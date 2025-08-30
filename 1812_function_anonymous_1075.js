(P$8, doA) => {
  var {
    Readable: hoA,
    Duplex: h34,
    PassThrough: g34
  } = X1("node:stream");
  var {
    InvalidArgumentError: N61,
    InvalidReturnValueError: u34,
    RequestAbortedError: d90
  } = E8();
  var mC = s4();
  var {
    AsyncResource: m34
  } = X1("node:async_hooks");
  var {
    addSignal: d34,
    removeSignal: c34
  } = q61();
  var foA = X1("node:assert");
  var Zs = Symbol("resume");
  class goA extends hoA {
    constructor() {
      super({
        autoDestroy: true
      });
      this[Zs] = null;
    }
    _read() {
      let {
        [Zs]: A
      } = this;
      if (A) {
        this[Zs] = null;
        A();
      }
    }
    _destroy(A, B) {
      this._read();
      B(A);
    }
  }
  class uoA extends hoA {
    constructor(A) {
      super({
        autoDestroy: true
      });
      this[Zs] = A;
    }
    _read() {
      this[Zs]();
    }
    _destroy(A, B) {
      if (!A && !this._readableState.endEmitted) {
        A = new d90();
      }
      B(A);
    }
  }
  class moA extends m34 {
    constructor(A, B) {
      if (!A || typeof A !== "object") {
        throw new N61("invalid opts");
      }
      if (typeof B !== "function") {
        throw new N61("invalid handler");
      }
      let {
        signal: Q,
        method: Z,
        opaque: G,
        onInfo: Y,
        responseHeaders: I
      } = A;
      if (Q && typeof Q.on !== "function" && typeof Q.addEventListener !== "function") {
        throw new N61("signal must be an EventEmitter or EventTarget");
      }
      if (Z === "CONNECT") {
        throw new N61("invalid method");
      }
      if (Y && typeof Y !== "function") {
        throw new N61("invalid onInfo callback");
      }
      super("UNDICI_PIPELINE");
      this.opaque = G || null;
      this.responseHeaders = I || null;
      this.handler = B;
      this.abort = null;
      this.context = null;
      this.onInfo = Y || null;
      this.req = new goA().on("error", mC.nop);
      this.ret = new h34({
        readableObjectMode: A.objectMode,
        autoDestroy: true,
        read: () => {
          let {
            body: W
          } = this;
          if (W?.resume) {
            W.resume();
          }
        },
        write: (W, J, X) => {
          let {
            req: F
          } = this;
          if (F.push(W, J) || F._readableState.destroyed) {
            X();
          } else {
            F[Zs] = X;
          }
        },
        destroy: (W, J) => {
          let {
            body: X,
            req: F,
            res: V,
            ret: K,
            abort: H
          } = this;
          if (!W && !K._readableState.endEmitted) {
            W = new d90();
          }
          if (H && W) {
            H();
          }
          mC.destroy(X, W);
          mC.destroy(F, W);
          mC.destroy(V, W);
          c34(this);
          J(W);
        }
      }).on("prefinish", () => {
        let {
          req: W
        } = this;
        W.push(null);
      });
      this.res = null;
      d34(this, Q);
    }
    onConnect(A, B) {
      let {
        ret: Q,
        res: Z
      } = this;
      if (this.reason) {
        A(this.reason);
        return;
      }
      foA(!Z, "pipeline cannot be retried");
      foA(!Q.destroyed);
      this.abort = A;
      this.context = B;
    }
    onHeaders(A, B, Q) {
      let {
        opaque: Z,
        handler: G,
        context: Y
      } = this;
      if (A < 200) {
        if (this.onInfo) {
          let W = this.responseHeaders === "raw" ? mC.parseRawHeaders(B) : mC.parseHeaders(B);
          this.onInfo({
            statusCode: A,
            headers: W
          });
        }
        return;
      }
      this.res = new uoA(Q);
      let I;
      try {
        this.handler = null;
        let W = this.responseHeaders === "raw" ? mC.parseRawHeaders(B) : mC.parseHeaders(B);
        I = this.runInAsyncScope(G, null, {
          statusCode: A,
          headers: W,
          opaque: Z,
          body: this.res,
          context: Y
        });
      } catch (W) {
        this.res.on("error", mC.nop);
        throw W;
      }
      if (!I || typeof I.on !== "function") {
        throw new u34("expected Readable");
      }
      I.on("data", W => {
        let {
          ret: J,
          body: X
        } = this;
        if (!J.push(W) && X.pause) {
          X.pause();
        }
      }).on("error", W => {
        let {
          ret: J
        } = this;
        mC.destroy(J, W);
      }).on("end", () => {
        let {
          ret: W
        } = this;
        W.push(null);
      }).on("close", () => {
        let {
          ret: W
        } = this;
        if (!W._readableState.ended) {
          mC.destroy(W, new d90());
        }
      });
      this.body = I;
    }
    onData(A) {
      let {
        res: B
      } = this;
      return B.push(A);
    }
    onComplete(A) {
      let {
        res: B
      } = this;
      B.push(null);
    }
    onError(A) {
      let {
        ret: B
      } = this;
      this.handler = null;
      mC.destroy(B, A);
    }
  }
  function l34(A, B) {
    try {
      let Q = new moA(A, B);
      this.dispatch({
        ...A,
        body: Q.req
      }, Q);
      return Q.ret;
    } catch (Q) {
      return new g34().destroy(Q);
    }
  }
  doA.exports = l34;
}