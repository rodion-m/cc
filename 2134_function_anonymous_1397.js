(p_8, FT2) => {
  var re4 = X1("events");
  var FR1 = X1("http");
  var {
    Duplex: l_8
  } = X1("stream");
  var {
    createHash: oe4
  } = X1("crypto");
  var WT2 = PI0();
  var Vu = a81();
  var te4 = IT2();
  var ee4 = XR1();
  var {
    GUID: A16,
    kWebSocket: B16
  } = QP();
  var Q16 = /^[+/0-9A-Za-z]{22}==$/;
  class XT2 extends re4 {
    constructor(A, B) {
      super();
      A = {
        allowSynchronousEvents: true,
        autoPong: true,
        maxPayload: 104857600,
        skipUTF8Validation: false,
        perMessageDeflate: false,
        handleProtocols: null,
        clientTracking: true,
        verifyClient: null,
        noServer: false,
        backlog: null,
        server: null,
        host: null,
        path: null,
        port: null,
        WebSocket: ee4,
        ...A
      };
      if (A.port == null && !A.server && !A.noServer || A.port != null && (A.server || A.noServer) || A.server && A.noServer) {
        throw new TypeError("One and only one of the \"port\", \"server\", or \"noServer\" options must be specified");
      }
      if (A.port != null) {
        this._server = FR1.createServer((Q, Z) => {
          let G = FR1.STATUS_CODES[426];
          Z.writeHead(426, {
            "Content-Length": G.length,
            "Content-Type": "text/plain"
          });
          Z.end(G);
        });
        this._server.listen(A.port, A.host, A.backlog, B);
      } else if (A.server) {
        this._server = A.server;
      }
      if (this._server) {
        let Q = this.emit.bind(this, "connection");
        this._removeListeners = Z16(this._server, {
          listening: this.emit.bind(this, "listening"),
          error: this.emit.bind(this, "error"),
          upgrade: (Z, G, Y) => {
            this.handleUpgrade(Z, G, Y, Q);
          }
        });
      }
      if (A.perMessageDeflate === true) {
        A.perMessageDeflate = {};
      }
      if (A.clientTracking) {
        this.clients = new Set();
        this._shouldEmitClose = false;
      }
      this.options = A;
      this._state = 0;
    }
    address() {
      if (this.options.noServer) {
        throw new Error("The server is operating in \"noServer\" mode");
      }
      if (!this._server) {
        return null;
      }
      return this._server.address();
    }
    close(A) {
      if (this._state === 2) {
        if (A) {
          this.once("close", () => {
            A(new Error("The server is not running"));
          });
        }
        process.nextTick(t81, this);
        return;
      }
      if (A) {
        this.once("close", A);
      }
      if (this._state === 1) {
        return;
      }
      this._state = 1;
      if (this.options.noServer || this.options.server) {
        if (this._server) {
          this._removeListeners();
          this._removeListeners = this._server = null;
        }
        if (this.clients) {
          if (!this.clients.size) {
            process.nextTick(t81, this);
          } else {
            this._shouldEmitClose = true;
          }
        } else {
          process.nextTick(t81, this);
        }
      } else {
        let B = this._server;
        this._removeListeners();
        this._removeListeners = this._server = null;
        B.close(() => {
          t81(this);
        });
      }
    }
    shouldHandle(A) {
      if (this.options.path) {
        let B = A.url.indexOf("?");
        if ((B !== -1 ? A.url.slice(0, B) : A.url) !== this.options.path) {
          return false;
        }
      }
      return true;
    }
    handleUpgrade(A, B, Q, Z) {
      B.on("error", JT2);
      let G = A.headers["sec-websocket-key"];
      let Y = A.headers.upgrade;
      let I = +A.headers["sec-websocket-version"];
      if (A.method !== "GET") {
        Ku(this, A, B, 405, "Invalid HTTP method");
        return;
      }
      if (Y === undefined || Y.toLowerCase() !== "websocket") {
        Ku(this, A, B, 400, "Invalid Upgrade header");
        return;
      }
      if (G === undefined || !Q16.test(G)) {
        Ku(this, A, B, 400, "Missing or invalid Sec-WebSocket-Key header");
        return;
      }
      if (I !== 13 && I !== 8) {
        Ku(this, A, B, 400, "Missing or invalid Sec-WebSocket-Version header", {
          "Sec-WebSocket-Version": "13, 8"
        });
        return;
      }
      if (!this.shouldHandle(A)) {
        e81(B, 400);
        return;
      }
      let W = A.headers["sec-websocket-protocol"];
      let J = new Set();
      if (W !== undefined) {
        try {
          J = te4.parse(W);
        } catch (V) {
          Ku(this, A, B, 400, "Invalid Sec-WebSocket-Protocol header");
          return;
        }
      }
      let X = A.headers["sec-websocket-extensions"];
      let F = {};
      if (this.options.perMessageDeflate && X !== undefined) {
        let V = new Vu(this.options.perMessageDeflate, true, this.options.maxPayload);
        try {
          let K = WT2.parse(X);
          if (K[Vu.extensionName]) {
            V.accept(K[Vu.extensionName]);
            F[Vu.extensionName] = V;
          }
        } catch (K) {
          Ku(this, A, B, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
          return;
        }
      }
      if (this.options.verifyClient) {
        let V = {
          origin: A.headers[`${I === 8 ? "sec-websocket-origin" : "origin"}`],
          secure: !!A.socket.authorized || !!A.socket.encrypted,
          req: A
        };
        if (this.options.verifyClient.length === 2) {
          this.options.verifyClient(V, (K, H, z, D) => {
            if (!K) {
              return e81(B, H || 401, z, D);
            }
            this.completeUpgrade(F, G, J, A, B, Q, Z);
          });
          return;
        }
        if (!this.options.verifyClient(V)) {
          return e81(B, 401);
        }
      }
      this.completeUpgrade(F, G, J, A, B, Q, Z);
    }
    completeUpgrade(A, B, Q, Z, G, Y, I) {
      if (!G.readable || !G.writable) {
        return G.destroy();
      }
      if (G[B16]) {
        throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
      }
      if (this._state > 0) {
        return e81(G, 503);
      }
      let J = ["HTTP/1.1 101 Switching Protocols", "Upgrade: websocket", "Connection: Upgrade", `Sec-WebSocket-Accept: ${oe4("sha1").update(B + A16).digest("base64")}`];
      let X = new this.options.WebSocket(null, undefined, this.options);
      if (Q.size) {
        let F = this.options.handleProtocols ? this.options.handleProtocols(Q, Z) : Q.values().next().value;
        if (F) {
          J.push(`Sec-WebSocket-Protocol: ${F}`);
          X._protocol = F;
        }
      }
      if (A[Vu.extensionName]) {
        let F = A[Vu.extensionName].params;
        let V = WT2.format({
          [Vu.extensionName]: [F]
        });
        J.push(`Sec-WebSocket-Extensions: ${V}`);
        X._extensions = A;
      }
      this.emit("headers", J, Z);
      G.write(J.concat(`\r
`).join(`\r
`));
      G.removeListener("error", JT2);
      X.setSocket(G, Y, {
        allowSynchronousEvents: this.options.allowSynchronousEvents,
        maxPayload: this.options.maxPayload,
        skipUTF8Validation: this.options.skipUTF8Validation
      });
      if (this.clients) {
        this.clients.add(X);
        X.on("close", () => {
          this.clients.delete(X);
          if (this._shouldEmitClose && !this.clients.size) {
            process.nextTick(t81, this);
          }
        });
      }
      I(X, Z);
    }
  }
  FT2.exports = XT2;
  function Z16(A, B) {
    for (let Q of Object.keys(B)) {
      A.on(Q, B[Q]);
    }
    return function Q() {
      for (let Z of Object.keys(B)) {
        A.removeListener(Z, B[Z]);
      }
    };
  }
  function t81(A) {
    A._state = 2;
    A.emit("close");
  }
  function JT2() {
    this.destroy();
  }
  function e81(A, B, Q, Z) {
    Q = Q || FR1.STATUS_CODES[B];
    Z = {
      Connection: "close",
      "Content-Type": "text/html",
      "Content-Length": Buffer.byteLength(Q),
      ...Z
    };
    A.once("finish", A.destroy);
    A.end(`HTTP/1.1 ${B} ${FR1.STATUS_CODES[B]}\r
${Object.keys(Z).map(G => `${G}: ${Z[G]}`).join(`\r
`)}\r
\r
${Q}`);
  }
  function Ku(A, B, Q, Z, G, Y) {
    if (A.listenerCount("wsClientError")) {
      let I = new Error(G);
      Error.captureStackTrace(I, Ku);
      A.emit("wsClientError", I, Q, B);
    } else {
      e81(Q, Z, G, Y);
    }
  }
}