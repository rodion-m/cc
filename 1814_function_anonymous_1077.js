(j$8, BtA) => {
  var a34 = X1("node:assert");
  var {
    AsyncResource: s34
  } = X1("node:async_hooks");
  var {
    InvalidArgumentError: l90,
    SocketError: r34
  } = E8();
  var ooA = s4();
  var {
    addSignal: o34,
    removeSignal: toA
  } = q61();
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
  function AtA(A, B) {
    if (B === undefined) {
      return new Promise((Q, Z) => {
        AtA.call(this, A, (G, Y) => {
          if (G) {
            return Z(G);
          } else {
            return Q(Y);
          }
        });
      });
    }
    try {
      let Q = new eoA(A, B);
      this.dispatch({
        ...A,
        method: "CONNECT"
      }, Q);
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
  BtA.exports = AtA;
}