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