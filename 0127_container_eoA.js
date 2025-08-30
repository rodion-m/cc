class eoA extends s34 {
    constructor(A, B) {
      if (!A || typeof A !== "object") {
        throw new l90("invalid opts");
      }
      if (typeof B !== "function") {
        throw new l90("invalid callback");
      }
      let {
        signal: Q,
        opaque: Z,
        responseHeaders: G
      } = A;
      if (Q && typeof Q.on !== "function" && typeof Q.addEventListener !== "function") {
        throw new l90("signal must be an EventEmitter or EventTarget");
      }
      super("UNDICI_CONNECT");
      this.opaque = Z || null;
      this.responseHeaders = G || null;
      this.callback = B;
      this.abort = null;
      o34(this, Q);
    }
    onConnect(A, B) {
      if (this.reason) {
        A(this.reason);
        return;
      }
      a34(this.callback);
      this.abort = A;
      this.context = B;
    }
    onHeaders() {
      throw new r34("bad connect", null);
    }
    onUpgrade(A, B, Q) {
      let {
        callback: Z,
        opaque: G,
        context: Y
      } = this;
      toA(this);
      this.callback = null;
      let I = B;
      if (I != null) {
        I = this.responseHeaders === "raw" ? ooA.parseRawHeaders(B) : ooA.parseHeaders(B);
      }
      this.runInAsyncScope(Z, null, null, {
        statusCode: A,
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
      toA(this);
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