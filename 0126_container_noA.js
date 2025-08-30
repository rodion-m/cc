class noA extends i34 {
    constructor(A, B) {
      if (!A || typeof A !== "object") {
        throw new c90("invalid opts");
      }
      if (typeof B !== "function") {
        throw new c90("invalid callback");
      }
      let {
        signal: Q,
        opaque: Z,
        responseHeaders: G
      } = A;
      if (Q && typeof Q.on !== "function" && typeof Q.addEventListener !== "function") {
        throw new c90("signal must be an EventEmitter or EventTarget");
      }
      super("UNDICI_UPGRADE");
      this.responseHeaders = G || null;
      this.opaque = Z || null;
      this.callback = B;
      this.abort = null;
      this.context = null;
      n34(this, Q);
    }
    onConnect(A, B) {
      if (this.reason) {
        A(this.reason);
        return;
      }
      ioA(this.callback);
      this.abort = A;
      this.context = null;
    }
    onHeaders() {
      throw new p34("bad upgrade", null);
    }
    onUpgrade(A, B, Q) {
      ioA(A === 101);
      let {
        callback: Z,
        opaque: G,
        context: Y
      } = this;
      poA(this);
      this.callback = null;
      let I = this.responseHeaders === "raw" ? loA.parseRawHeaders(B) : loA.parseHeaders(B);
      this.runInAsyncScope(Z, null, null, {
        headers: I,
        socket: Q,
        opaque: G,
        context: Y
      });
    }
    onError(A) {
      let {
        callback: B,
        opaque: Q
      } = this;
      poA(this);
      if (B) {
        this.callback = null;
        queueMicrotask(() => {
          this.runInAsyncScope(B, null, A, {
            opaque: Q
          });
        });
      }
    }
  }