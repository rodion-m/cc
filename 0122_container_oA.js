class _oA extends b34 {
    constructor(A, B, Q) {
      if (!A || typeof A !== "object") {
        throw new Qs("invalid opts");
      }
      let {
        signal: Z,
        method: G,
        opaque: Y,
        body: I,
        onInfo: W,
        responseHeaders: J,
        throwOnError: X
      } = A;
      try {
        if (typeof Q !== "function") {
          throw new Qs("invalid callback");
        }
        if (typeof B !== "function") {
          throw new Qs("invalid factory");
        }
        if (Z && typeof Z.on !== "function" && typeof Z.addEventListener !== "function") {
          throw new Qs("signal must be an EventEmitter or EventTarget");
        }
        if (G === "CONNECT") {
          throw new Qs("invalid method");
        }
        if (W && typeof W !== "function") {
          throw new Qs("invalid onInfo callback");
        }
        super("UNDICI_STREAM");
      } catch (F) {
        if (s$.isStream(I)) {
          s$.destroy(I.on("error", s$.nop), F);
        }
        throw F;
      }
      this.responseHeaders = J || null;
      this.opaque = Y || null;
      this.factory = B;
      this.callback = Q;
      this.res = null;
      this.abort = null;
      this.context = null;
      this.trailers = null;
      this.body = I;
      this.onInfo = W || null;
      this.throwOnError = X || false;
      if (s$.isStream(I)) {
        I.on("error", F => {
          this.onError(F);
        });
      }
      f34(this, Z);
    }
    onConnect(A, B) {
      if (this.reason) {
        A(this.reason);
        return;
      }
      y34(this.callback);
      this.abort = A;
      this.context = B;
    }
    onHeaders(A, B, Q, Z) {
      let {
        factory: G,
        opaque: Y,
        context: I,
        callback: W,
        responseHeaders: J
      } = this;
      let X = J === "raw" ? s$.parseRawHeaders(B) : s$.parseHeaders(B);
      if (A < 200) {
        if (this.onInfo) {
          this.onInfo({
            statusCode: A,
            headers: X
          });
        }
        return;
      }
      this.factory = null;
      let F;
      if (this.throwOnError && A >= 400) {
        let H = (J === "raw" ? s$.parseHeaders(B) : X)["content-type"];
        F = new _34();
        this.callback = null;
        this.runInAsyncScope(v34, null, {
          callback: W,
          body: F,
          contentType: H,
          statusCode: A,
          statusMessage: Z,
          headers: X
        });
      } else {
        if (G === null) {
          return;
        }
        F = this.runInAsyncScope(G, null, {
          statusCode: A,
          headers: X,
          opaque: Y,
          context: I
        });
        if (!F || typeof F.write !== "function" || typeof F.end !== "function" || typeof F.on !== "function") {
          throw new x34("expected Writable");
        }
        k34(F, {
          readable: false
        }, K => {
          let {
            callback: H,
            res: z,
            opaque: D,
            trailers: C,
            abort: w
          } = this;
          this.res = null;
          if (K || !z.readable) {
            s$.destroy(z, K);
          }
          this.callback = null;
          this.runInAsyncScope(H, null, K || null, {
            opaque: D,
            trailers: C
          });
          if (K) {
            w();
          }
        });
      }
      F.on("drain", Q);
      this.res = F;
      return (F.writableNeedDrain !== undefined ? F.writableNeedDrain : F._writableState?.needDrain) !== true;
    }
    onData(A) {
      let {
        res: B
      } = this;
      if (B) {
        return B.write(A);
      } else {
        return true;
      }
    }
    onComplete(A) {
      let {
        res: B
      } = this;
      koA(this);
      if (!B) {
        return;
      }
      this.trailers = s$.parseHeaders(A);
      B.end();
    }
    onError(A) {
      let {
        res: B,
        callback: Q,
        opaque: Z,
        body: G
      } = this;
      koA(this);
      this.factory = null;
      if (B) {
        this.res = null;
        s$.destroy(B, A);
      } else if (Q) {
        this.callback = null;
        queueMicrotask(() => {
          this.runInAsyncScope(Q, null, A, {
            opaque: Z
          });
        });
      }
      if (G) {
        this.body = null;
        s$.destroy(G, A);
      }
    }
  }