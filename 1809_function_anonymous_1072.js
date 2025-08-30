(O$8, m90) => {
  var M34 = X1("node:assert");
  var {
    Readable: O34
  } = h90();
  var {
    InvalidArgumentError: As,
    RequestAbortedError: RoA
  } = E8();
  var qz = s4();
  var {
    getResolveErrorBodyCallback: R34
  } = g90();
  var {
    AsyncResource: T34
  } = X1("node:async_hooks");
  class u90 extends T34 {
    constructor(A, B) {
      if (!A || typeof A !== "object") {
        throw new As("invalid opts");
      }
      let {
        signal: Q,
        method: Z,
        opaque: G,
        body: Y,
        onInfo: I,
        responseHeaders: W,
        throwOnError: J,
        highWaterMark: X
      } = A;
      try {
        if (typeof B !== "function") {
          throw new As("invalid callback");
        }
        if (X && (typeof X !== "number" || X < 0)) {
          throw new As("invalid highWaterMark");
        }
        if (Q && typeof Q.on !== "function" && typeof Q.addEventListener !== "function") {
          throw new As("signal must be an EventEmitter or EventTarget");
        }
        if (Z === "CONNECT") {
          throw new As("invalid method");
        }
        if (I && typeof I !== "function") {
          throw new As("invalid onInfo callback");
        }
        super("UNDICI_REQUEST");
      } catch (F) {
        if (qz.isStream(Y)) {
          qz.destroy(Y.on("error", qz.nop), F);
        }
        throw F;
      }
      this.method = Z;
      this.responseHeaders = W || null;
      this.opaque = G || null;
      this.callback = B;
      this.res = null;
      this.abort = null;
      this.body = Y;
      this.trailers = {};
      this.context = null;
      this.onInfo = I || null;
      this.throwOnError = J;
      this.highWaterMark = X;
      this.signal = Q;
      this.reason = null;
      this.removeAbortListener = null;
      if (qz.isStream(Y)) {
        Y.on("error", F => {
          this.onError(F);
        });
      }
      if (this.signal) {
        if (this.signal.aborted) {
          this.reason = this.signal.reason ?? new RoA();
        } else {
          this.removeAbortListener = qz.addAbortListener(this.signal, () => {
            this.reason = this.signal.reason ?? new RoA();
            if (this.res) {
              qz.destroy(this.res.on("error", qz.nop), this.reason);
            } else if (this.abort) {
              this.abort(this.reason);
            }
            if (this.removeAbortListener) {
              this.res?.off("close", this.removeAbortListener);
              this.removeAbortListener();
              this.removeAbortListener = null;
            }
          });
        }
      }
    }
    onConnect(A, B) {
      if (this.reason) {
        A(this.reason);
        return;
      }
      M34(this.callback);
      this.abort = A;
      this.context = B;
    }
    onHeaders(A, B, Q, Z) {
      let {
        callback: G,
        opaque: Y,
        abort: I,
        context: W,
        responseHeaders: J,
        highWaterMark: X
      } = this;
      let F = J === "raw" ? qz.parseRawHeaders(B) : qz.parseHeaders(B);
      if (A < 200) {
        if (this.onInfo) {
          this.onInfo({
            statusCode: A,
            headers: F
          });
        }
        return;
      }
      let V = J === "raw" ? qz.parseHeaders(B) : F;
      let K = V["content-type"];
      let H = V["content-length"];
      let z = new O34({
        resume: Q,
        abort: I,
        contentType: K,
        contentLength: this.method !== "HEAD" && H ? Number(H) : null,
        highWaterMark: X
      });
      if (this.removeAbortListener) {
        z.on("close", this.removeAbortListener);
      }
      this.callback = null;
      this.res = z;
      if (G !== null) {
        if (this.throwOnError && A >= 400) {
          this.runInAsyncScope(R34, null, {
            callback: G,
            body: z,
            contentType: K,
            statusCode: A,
            statusMessage: Z,
            headers: F
          });
        } else {
          this.runInAsyncScope(G, null, null, {
            statusCode: A,
            headers: F,
            trailers: this.trailers,
            opaque: Y,
            body: z,
            context: W
          });
        }
      }
    }
    onData(A) {
      return this.res.push(A);
    }
    onComplete(A) {
      qz.parseHeaders(A, this.trailers);
      this.res.push(null);
    }
    onError(A) {
      let {
        res: B,
        callback: Q,
        body: Z,
        opaque: G
      } = this;
      if (Q) {
        this.callback = null;
        queueMicrotask(() => {
          this.runInAsyncScope(Q, null, A, {
            opaque: G
          });
        });
      }
      if (B) {
        this.res = null;
        queueMicrotask(() => {
          qz.destroy(B, A);
        });
      }
      if (Z) {
        this.body = null;
        qz.destroy(Z, A);
      }
      if (this.removeAbortListener) {
        B?.off("close", this.removeAbortListener);
        this.removeAbortListener();
        this.removeAbortListener = null;
      }
    }
  }
  function ToA(A, B) {
    if (B === undefined) {
      return new Promise((Q, Z) => {
        ToA.call(this, A, (G, Y) => {
          if (G) {
            return Z(G);
          } else {
            return Q(Y);
          }
        });
      });
    }
    try {
      this.dispatch(A, new u90(A, B));
    } catch (Q) {
      if (typeof B !== "function") {
        throw Q;
      }
      let Z = A?.opaque;
      queueMicrotask(() => B(Q, {
        opaque: Z
      }));
    }
  }
  m90.exports = ToA;
  m90.exports.RequestHandler = u90;
}