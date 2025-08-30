(u_8, AT2) => {
  var Ee4 = X1("events");
  var $e4 = X1("https");
  var we4 = X1("http");
  var pR2 = X1("net");
  var qe4 = X1("tls");
  var {
    randomBytes: Ne4,
    createHash: Le4
  } = X1("crypto");
  var {
    Duplex: h_8,
    Readable: g_8
  } = X1("stream");
  var {
    URL: SI0
  } = X1("url");
  var j_ = a81();
  var Me4 = MI0();
  var Oe4 = RI0();
  var {
    isBlob: Re4
  } = Po();
  var {
    BINARY_TYPES: cR2,
    EMPTY_BUFFER: IR1,
    GUID: Te4,
    kForOnEventAttribute: jI0,
    kListener: Pe4,
    kStatusCode: Se4,
    kWebSocket: xW,
    NOOP: iR2
  } = QP();
  var {
    EventTarget: {
      addEventListener: je4,
      removeEventListener: ye4
    }
  } = mR2();
  var {
    format: ke4,
    parse: _e4
  } = PI0();
  var {
    toBuffer: xe4
  } = i81();
  var nR2 = Symbol("kAborted");
  var yI0 = [8, 13];
  var GP = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
  var ve4 = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
  class o9 extends Ee4 {
    constructor(A, B, Q) {
      super();
      this._binaryType = cR2[0];
      this._closeCode = 1006;
      this._closeFrameReceived = false;
      this._closeFrameSent = false;
      this._closeMessage = IR1;
      this._closeTimer = null;
      this._errorEmitted = false;
      this._extensions = {};
      this._paused = false;
      this._protocol = "";
      this._readyState = o9.CONNECTING;
      this._receiver = null;
      this._sender = null;
      this._socket = null;
      if (A !== null) {
        this._bufferedAmount = 0;
        this._isServer = false;
        this._redirects = 0;
        if (B === undefined) {
          B = [];
        } else if (!Array.isArray(B)) {
          if (typeof B === "object" && B !== null) {
            Q = B;
            B = [];
          } else {
            B = [B];
          }
        }
        aR2(this, A, B, Q);
      } else {
        this._autoPong = Q.autoPong;
        this._isServer = true;
      }
    }
    get binaryType() {
      return this._binaryType;
    }
    set binaryType(A) {
      if (!cR2.includes(A)) {
        return;
      }
      this._binaryType = A;
      if (this._receiver) {
        this._receiver._binaryType = A;
      }
    }
    get bufferedAmount() {
      if (!this._socket) {
        return this._bufferedAmount;
      }
      return this._socket._writableState.length + this._sender._bufferedBytes;
    }
    get extensions() {
      return Object.keys(this._extensions).join();
    }
    get isPaused() {
      return this._paused;
    }
    get onclose() {
      return null;
    }
    get onerror() {
      return null;
    }
    get onopen() {
      return null;
    }
    get onmessage() {
      return null;
    }
    get protocol() {
      return this._protocol;
    }
    get readyState() {
      return this._readyState;
    }
    get url() {
      return this._url;
    }
    setSocket(A, B, Q) {
      let Z = new Me4({
        allowSynchronousEvents: Q.allowSynchronousEvents,
        binaryType: this.binaryType,
        extensions: this._extensions,
        isServer: this._isServer,
        maxPayload: Q.maxPayload,
        skipUTF8Validation: Q.skipUTF8Validation
      });
      let G = new Oe4(A, this._extensions, Q.generateMask);
      this._receiver = Z;
      this._sender = G;
      this._socket = A;
      Z[xW] = this;
      G[xW] = this;
      A[xW] = this;
      Z.on("conclude", he4);
      Z.on("drain", ge4);
      Z.on("error", ue4);
      Z.on("message", me4);
      Z.on("ping", de4);
      Z.on("pong", ce4);
      G.onerror = le4;
      if (A.setTimeout) {
        A.setTimeout(0);
      }
      if (A.setNoDelay) {
        A.setNoDelay();
      }
      if (B.length > 0) {
        A.unshift(B);
      }
      A.on("close", oR2);
      A.on("data", JR1);
      A.on("end", tR2);
      A.on("error", eR2);
      this._readyState = o9.OPEN;
      this.emit("open");
    }
    emitClose() {
      if (!this._socket) {
        this._readyState = o9.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
        return;
      }
      if (this._extensions[j_.extensionName]) {
        this._extensions[j_.extensionName].cleanup();
      }
      this._receiver.removeAllListeners();
      this._readyState = o9.CLOSED;
      this.emit("close", this._closeCode, this._closeMessage);
    }
    close(A, B) {
      if (this.readyState === o9.CLOSED) {
        return;
      }
      if (this.readyState === o9.CONNECTING) {
        dz(this, this._req, "WebSocket was closed before the connection was established");
        return;
      }
      if (this.readyState === o9.CLOSING) {
        if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
          this._socket.end();
        }
        return;
      }
      this._readyState = o9.CLOSING;
      this._sender.close(A, B, !this._isServer, Q => {
        if (Q) {
          return;
        }
        this._closeFrameSent = true;
        if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
          this._socket.end();
        }
      });
      rR2(this);
    }
    pause() {
      if (this.readyState === o9.CONNECTING || this.readyState === o9.CLOSED) {
        return;
      }
      this._paused = true;
      this._socket.pause();
    }
    ping(A, B, Q) {
      if (this.readyState === o9.CONNECTING) {
        throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
      }
      if (typeof A === "function") {
        Q = A;
        A = B = undefined;
      } else if (typeof B === "function") {
        Q = B;
        B = undefined;
      }
      if (typeof A === "number") {
        A = A.toString();
      }
      if (this.readyState !== o9.OPEN) {
        kI0(this, A, Q);
        return;
      }
      if (B === undefined) {
        B = !this._isServer;
      }
      this._sender.ping(A || IR1, B, Q);
    }
    pong(A, B, Q) {
      if (this.readyState === o9.CONNECTING) {
        throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
      }
      if (typeof A === "function") {
        Q = A;
        A = B = undefined;
      } else if (typeof B === "function") {
        Q = B;
        B = undefined;
      }
      if (typeof A === "number") {
        A = A.toString();
      }
      if (this.readyState !== o9.OPEN) {
        kI0(this, A, Q);
        return;
      }
      if (B === undefined) {
        B = !this._isServer;
      }
      this._sender.pong(A || IR1, B, Q);
    }
    resume() {
      if (this.readyState === o9.CONNECTING || this.readyState === o9.CLOSED) {
        return;
      }
      this._paused = false;
      if (!this._receiver._writableState.needDrain) {
        this._socket.resume();
      }
    }
    send(A, B, Q) {
      if (this.readyState === o9.CONNECTING) {
        throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
      }
      if (typeof B === "function") {
        Q = B;
        B = {};
      }
      if (typeof A === "number") {
        A = A.toString();
      }
      if (this.readyState !== o9.OPEN) {
        kI0(this, A, Q);
        return;
      }
      let Z = {
        binary: typeof A !== "string",
        mask: !this._isServer,
        compress: true,
        fin: true,
        ...B
      };
      if (!this._extensions[j_.extensionName]) {
        Z.compress = false;
      }
      this._sender.send(A || IR1, Z, Q);
    }
    terminate() {
      if (this.readyState === o9.CLOSED) {
        return;
      }
      if (this.readyState === o9.CONNECTING) {
        dz(this, this._req, "WebSocket was closed before the connection was established");
        return;
      }
      if (this._socket) {
        this._readyState = o9.CLOSING;
        this._socket.destroy();
      }
    }
  }
  Object.defineProperty(o9, "CONNECTING", {
    enumerable: true,
    value: GP.indexOf("CONNECTING")
  });
  Object.defineProperty(o9.prototype, "CONNECTING", {
    enumerable: true,
    value: GP.indexOf("CONNECTING")
  });
  Object.defineProperty(o9, "OPEN", {
    enumerable: true,
    value: GP.indexOf("OPEN")
  });
  Object.defineProperty(o9.prototype, "OPEN", {
    enumerable: true,
    value: GP.indexOf("OPEN")
  });
  Object.defineProperty(o9, "CLOSING", {
    enumerable: true,
    value: GP.indexOf("CLOSING")
  });
  Object.defineProperty(o9.prototype, "CLOSING", {
    enumerable: true,
    value: GP.indexOf("CLOSING")
  });
  Object.defineProperty(o9, "CLOSED", {
    enumerable: true,
    value: GP.indexOf("CLOSED")
  });
  Object.defineProperty(o9.prototype, "CLOSED", {
    enumerable: true,
    value: GP.indexOf("CLOSED")
  });
  ["binaryType", "bufferedAmount", "extensions", "isPaused", "protocol", "readyState", "url"].forEach(A => {
    Object.defineProperty(o9.prototype, A, {
      enumerable: true
    });
  });
  ["open", "error", "close", "message"].forEach(A => {
    Object.defineProperty(o9.prototype, `on${A}`, {
      enumerable: true,
      get() {
        for (let B of this.listeners(A)) {
          if (B[jI0]) {
            return B[Pe4];
          }
        }
        return null;
      },
      set(B) {
        for (let Q of this.listeners(A)) {
          if (Q[jI0]) {
            this.removeListener(A, Q);
            break;
          }
        }
        if (typeof B !== "function") {
          return;
        }
        this.addEventListener(A, B, {
          [jI0]: true
        });
      }
    });
  });
  o9.prototype.addEventListener = je4;
  o9.prototype.removeEventListener = ye4;
  AT2.exports = o9;
  function aR2(A, B, Q, Z) {
    let G = {
      allowSynchronousEvents: true,
      autoPong: true,
      protocolVersion: yI0[1],
      maxPayload: 104857600,
      skipUTF8Validation: false,
      perMessageDeflate: true,
      followRedirects: false,
      maxRedirects: 10,
      ...Z,
      socketPath: undefined,
      hostname: undefined,
      protocol: undefined,
      timeout: undefined,
      method: "GET",
      host: undefined,
      path: undefined,
      port: undefined
    };
    A._autoPong = G.autoPong;
    if (!yI0.includes(G.protocolVersion)) {
      throw new RangeError(`Unsupported protocol version: ${G.protocolVersion} (supported versions: ${yI0.join(", ")})`);
    }
    let Y;
    if (B instanceof SI0) {
      Y = B;
    } else {
      try {
        Y = new SI0(B);
      } catch (D) {
        throw new SyntaxError(`Invalid URL: ${B}`);
      }
    }
    if (Y.protocol === "http:") {
      Y.protocol = "ws:";
    } else if (Y.protocol === "https:") {
      Y.protocol = "wss:";
    }
    A._url = Y.href;
    let I = Y.protocol === "wss:";
    let W = Y.protocol === "ws+unix:";
    let J;
    if (Y.protocol !== "ws:" && !I && !W) {
      J = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
    } else if (W && !Y.pathname) {
      J = "The URL's pathname is empty";
    } else if (Y.hash) {
      J = "The URL contains a fragment identifier";
    }
    if (J) {
      let D = new SyntaxError(J);
      if (A._redirects === 0) {
        throw D;
      } else {
        WR1(A, D);
        return;
      }
    }
    let X = I ? 443 : 80;
    let F = Ne4(16).toString("base64");
    let V = I ? $e4.request : we4.request;
    let K = new Set();
    let H;
    G.createConnection = G.createConnection || (I ? fe4 : be4);
    G.defaultPort = G.defaultPort || X;
    G.port = Y.port || X;
    G.host = Y.hostname.startsWith("[") ? Y.hostname.slice(1, -1) : Y.hostname;
    G.headers = {
      ...G.headers,
      "Sec-WebSocket-Version": G.protocolVersion,
      "Sec-WebSocket-Key": F,
      Connection: "Upgrade",
      Upgrade: "websocket"
    };
    G.path = Y.pathname + Y.search;
    G.timeout = G.handshakeTimeout;
    if (G.perMessageDeflate) {
      H = new j_(G.perMessageDeflate !== true ? G.perMessageDeflate : {}, false, G.maxPayload);
      G.headers["Sec-WebSocket-Extensions"] = ke4({
        [j_.extensionName]: H.offer()
      });
    }
    if (Q.length) {
      for (let D of Q) {
        if (typeof D !== "string" || !ve4.test(D) || K.has(D)) {
          throw new SyntaxError("An invalid or duplicated subprotocol was specified");
        }
        K.add(D);
      }
      G.headers["Sec-WebSocket-Protocol"] = Q.join(",");
    }
    if (G.origin) {
      if (G.protocolVersion < 13) {
        G.headers["Sec-WebSocket-Origin"] = G.origin;
      } else {
        G.headers.Origin = G.origin;
      }
    }
    if (Y.username || Y.password) {
      G.auth = `${Y.username}:${Y.password}`;
    }
    if (W) {
      let D = G.path.split(":");
      G.socketPath = D[0];
      G.path = D[1];
    }
    let z;
    if (G.followRedirects) {
      if (A._redirects === 0) {
        A._originalIpc = W;
        A._originalSecure = I;
        A._originalHostOrSocketPath = W ? G.socketPath : Y.host;
        let D = Z && Z.headers;
        Z = {
          ...Z,
          headers: {}
        };
        if (D) {
          for (let [C, w] of Object.entries(D)) {
            Z.headers[C.toLowerCase()] = w;
          }
        }
      } else if (A.listenerCount("redirect") === 0) {
        let D = W ? A._originalIpc ? G.socketPath === A._originalHostOrSocketPath : false : A._originalIpc ? false : Y.host === A._originalHostOrSocketPath;
        if (!D || A._originalSecure && !I) {
          delete G.headers.authorization;
          delete G.headers.cookie;
          if (!D) {
            delete G.headers.host;
          }
          G.auth = undefined;
        }
      }
      if (G.auth && !Z.headers.authorization) {
        Z.headers.authorization = "Basic " + Buffer.from(G.auth).toString("base64");
      }
      z = A._req = V(G);
      if (A._redirects) {
        A.emit("redirect", A.url, z);
      }
    } else {
      z = A._req = V(G);
    }
    if (G.timeout) {
      z.on("timeout", () => {
        dz(A, z, "Opening handshake has timed out");
      });
    }
    z.on("error", D => {
      if (z === null || z[nR2]) {
        return;
      }
      z = A._req = null;
      WR1(A, D);
    });
    z.on("response", D => {
      let C = D.headers.location;
      let w = D.statusCode;
      if (C && G.followRedirects && w >= 300 && w < 400) {
        if (++A._redirects > G.maxRedirects) {
          dz(A, z, "Maximum redirects exceeded");
          return;
        }
        z.abort();
        let L;
        try {
          L = new SI0(C, B);
        } catch (N) {
          let T = new SyntaxError(`Invalid URL: ${C}`);
          WR1(A, T);
          return;
        }
        aR2(A, L, Q, Z);
      } else if (!A.emit("unexpected-response", z, D)) {
        dz(A, z, `Unexpected server response: ${D.statusCode}`);
      }
    });
    z.on("upgrade", (D, C, w) => {
      A.emit("upgrade", D);
      if (A.readyState !== o9.CONNECTING) {
        return;
      }
      z = A._req = null;
      let L = D.headers.upgrade;
      if (L === undefined || L.toLowerCase() !== "websocket") {
        dz(A, C, "Invalid Upgrade header");
        return;
      }
      let N = Le4("sha1").update(F + Te4).digest("base64");
      if (D.headers["sec-websocket-accept"] !== N) {
        dz(A, C, "Invalid Sec-WebSocket-Accept header");
        return;
      }
      let T = D.headers["sec-websocket-protocol"];
      let M;
      if (T !== undefined) {
        if (!K.size) {
          M = "Server sent a subprotocol but none was requested";
        } else if (!K.has(T)) {
          M = "Server sent an invalid subprotocol";
        }
      } else if (K.size) {
        M = "Server sent no subprotocol";
      }
      if (M) {
        dz(A, C, M);
        return;
      }
      if (T) {
        A._protocol = T;
      }
      let P = D.headers["sec-websocket-extensions"];
      if (P !== undefined) {
        if (!H) {
          dz(A, C, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
          return;
        }
        let _;
        try {
          _ = _e4(P);
        } catch (j) {
          dz(A, C, "Invalid Sec-WebSocket-Extensions header");
          return;
        }
        let b = Object.keys(_);
        if (b.length !== 1 || b[0] !== j_.extensionName) {
          dz(A, C, "Server indicated an extension that was not requested");
          return;
        }
        try {
          H.accept(_[j_.extensionName]);
        } catch (j) {
          dz(A, C, "Invalid Sec-WebSocket-Extensions header");
          return;
        }
        A._extensions[j_.extensionName] = H;
      }
      A.setSocket(C, w, {
        allowSynchronousEvents: G.allowSynchronousEvents,
        generateMask: G.generateMask,
        maxPayload: G.maxPayload,
        skipUTF8Validation: G.skipUTF8Validation
      });
    });
    if (G.finishRequest) {
      G.finishRequest(z, A);
    } else {
      z.end();
    }
  }
  function WR1(A, B) {
    A._readyState = o9.CLOSING;
    A._errorEmitted = true;
    A.emit("error", B);
    A.emitClose();
  }
  function be4(A) {
    A.path = A.socketPath;
    return pR2.connect(A);
  }
  function fe4(A) {
    A.path = undefined;
    if (!A.servername && A.servername !== "") {
      A.servername = pR2.isIP(A.host) ? "" : A.host;
    }
    return qe4.connect(A);
  }
  function dz(A, B, Q) {
    A._readyState = o9.CLOSING;
    let Z = new Error(Q);
    Error.captureStackTrace(Z, dz);
    if (B.setHeader) {
      B[nR2] = true;
      B.abort();
      if (B.socket && !B.socket.destroyed) {
        B.socket.destroy();
      }
      process.nextTick(WR1, A, Z);
    } else {
      B.destroy(Z);
      B.once("error", A.emit.bind(A, "error"));
      B.once("close", A.emitClose.bind(A));
    }
  }
  function kI0(A, B, Q) {
    if (B) {
      let Z = Re4(B) ? B.size : xe4(B).length;
      if (A._socket) {
        A._sender._bufferedBytes += Z;
      } else {
        A._bufferedAmount += Z;
      }
    }
    if (Q) {
      let Z = new Error(`WebSocket is not open: readyState ${A.readyState} (${GP[A.readyState]})`);
      process.nextTick(Q, Z);
    }
  }
  function he4(A, B) {
    let Q = this[xW];
    Q._closeFrameReceived = true;
    Q._closeMessage = B;
    Q._closeCode = A;
    if (Q._socket[xW] === undefined) {
      return;
    }
    Q._socket.removeListener("data", JR1);
    process.nextTick(sR2, Q._socket);
    if (A === 1005) {
      Q.close();
    } else {
      Q.close(A, B);
    }
  }
  function ge4() {
    let A = this[xW];
    if (!A.isPaused) {
      A._socket.resume();
    }
  }
  function ue4(A) {
    let B = this[xW];
    if (B._socket[xW] !== undefined) {
      B._socket.removeListener("data", JR1);
      process.nextTick(sR2, B._socket);
      B.close(A[Se4]);
    }
    if (!B._errorEmitted) {
      B._errorEmitted = true;
      B.emit("error", A);
    }
  }
  function lR2() {
    this[xW].emitClose();
  }
  function me4(A, B) {
    this[xW].emit("message", A, B);
  }
  function de4(A) {
    let B = this[xW];
    if (B._autoPong) {
      B.pong(A, !this._isServer, iR2);
    }
    B.emit("ping", A);
  }
  function ce4(A) {
    this[xW].emit("pong", A);
  }
  function sR2(A) {
    A.resume();
  }
  function le4(A) {
    let B = this[xW];
    if (B.readyState === o9.CLOSED) {
      return;
    }
    if (B.readyState === o9.OPEN) {
      B._readyState = o9.CLOSING;
      rR2(B);
    }
    this._socket.end();
    if (!B._errorEmitted) {
      B._errorEmitted = true;
      B.emit("error", A);
    }
  }
  function rR2(A) {
    A._closeTimer = setTimeout(A._socket.destroy.bind(A._socket), 30000);
  }
  function oR2() {
    let A = this[xW];
    this.removeListener("close", oR2);
    this.removeListener("data", JR1);
    this.removeListener("end", tR2);
    A._readyState = o9.CLOSING;
    let B;
    if (!this._readableState.endEmitted && !A._closeFrameReceived && !A._receiver._writableState.errorEmitted && (B = A._socket.read()) !== null) {
      A._receiver.write(B);
    }
    A._receiver.end();
    this[xW] = undefined;
    clearTimeout(A._closeTimer);
    if (A._receiver._writableState.finished || A._receiver._writableState.errorEmitted) {
      A.emitClose();
    } else {
      A._receiver.on("error", lR2);
      A._receiver.on("finish", lR2);
    }
  }
  function JR1(A) {
    if (!this[xW]._receiver.write(A)) {
      this.pause();
    }
  }
  function tR2() {
    let A = this[xW];
    A._readyState = o9.CLOSING;
    A._receiver.end();
    this.end();
  }
  function eR2() {
    let A = this[xW];
    this.removeListener("error", eR2);
    this.on("error", iR2);
    if (A) {
      A._readyState = o9.CLOSING;
      this.destroy();
    }
  }
}