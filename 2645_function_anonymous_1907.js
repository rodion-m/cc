(fX7, KCB) => {
  KCB.exports = xG1;
  var z$0 = SM();
  (xG1.prototype = Object.create(z$0.EventEmitter.prototype)).constructor = xG1;
  function xG1(A, B, Q) {
    if (typeof A !== "function") {
      throw TypeError("rpcImpl must be a function");
    }
    z$0.EventEmitter.call(this);
    this.rpcImpl = A;
    this.requestDelimited = Boolean(B);
    this.responseDelimited = Boolean(Q);
  }
  xG1.prototype.rpcCall = function A(B, Q, Z, G, Y) {
    if (!G) {
      throw TypeError("request must be specified");
    }
    var I = this;
    if (!Y) {
      return z$0.asPromise(A, I, B, Q, Z, G);
    }
    if (!I.rpcImpl) {
      setTimeout(function () {
        Y(Error("already ended"));
      }, 0);
      return;
    }
    try {
      return I.rpcImpl(B, Q[I.requestDelimited ? "encodeDelimited" : "encode"](G).finish(), function W(J, X) {
        if (J) {
          I.emit("error", J, B);
          return Y(J);
        }
        if (X === null) {
          I.end(true);
          return;
        }
        if (!(X instanceof Z)) {
          try {
            X = Z[I.responseDelimited ? "decodeDelimited" : "decode"](X);
          } catch (F) {
            I.emit("error", F, B);
            return Y(F);
          }
        }
        I.emit("data", X, B);
        return Y(null, X);
      });
    } catch (W) {
      I.emit("error", W, B);
      setTimeout(function () {
        Y(W);
      }, 0);
      return;
    }
  };
  xG1.prototype.end = function A(B) {
    if (this.rpcImpl) {
      if (!B) {
        this.rpcImpl(null, null, null);
      }
      this.rpcImpl = null;
      this.emit("end").off();
    }
    return this;
  };
}