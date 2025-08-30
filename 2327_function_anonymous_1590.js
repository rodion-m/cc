(mn8, Ia2) => {
  var en2 = ft().Buffer;
  var tn2 = _V0();
  var eE6 = fV0();
  var A$6 = X1("stream");
  var Aa2 = hV0();
  var B$6 = X1("util");
  var Q$6 = /^[a-zA-Z0-9\-_]+?\.[a-zA-Z0-9\-_]+?\.([a-zA-Z0-9\-_]+)?$/;
  function Z$6(A) {
    return Object.prototype.toString.call(A) === "[object Object]";
  }
  function G$6(A) {
    if (Z$6(A)) {
      return A;
    }
    try {
      return JSON.parse(A);
    } catch (B) {
      return;
    }
  }
  function Ba2(A) {
    var B = A.split(".", 1)[0];
    return G$6(en2.from(B, "base64").toString("binary"));
  }
  function Y$6(A) {
    return A.split(".", 2).join(".");
  }
  function Qa2(A) {
    return A.split(".")[2];
  }
  function I$6(A, B) {
    B = B || "utf8";
    var Q = A.split(".")[1];
    return en2.from(Q, "base64").toString(B);
  }
  function Za2(A) {
    return Q$6.test(A) && !!Ba2(A);
  }
  function Ga2(A, B, Q) {
    if (!B) {
      var Z = new Error("Missing algorithm parameter for jws.verify");
      Z.code = "MISSING_ALGORITHM";
      throw Z;
    }
    A = Aa2(A);
    var G = Qa2(A);
    var Y = Y$6(A);
    var I = eE6(B);
    return I.verify(Y, G, Q);
  }
  function Ya2(A, B) {
    B = B || {};
    A = Aa2(A);
    if (!Za2(A)) {
      return null;
    }
    var Q = Ba2(A);
    if (!Q) {
      return null;
    }
    var Z = I$6(A);
    if (Q.typ === "JWT" || B.json) {
      Z = JSON.parse(Z, B.encoding);
    }
    return {
      header: Q,
      payload: Z,
      signature: Qa2(A)
    };
  }
  function mt(A) {
    A = A || {};
    var B = A.secret || A.publicKey || A.key;
    var Q = new tn2(B);
    this.readable = true;
    this.algorithm = A.algorithm;
    this.encoding = A.encoding;
    this.secret = this.publicKey = this.key = Q;
    this.signature = new tn2(A.signature);
    this.secret.once("close", function () {
      if (!this.signature.writable && this.readable) {
        this.verify();
      }
    }.bind(this));
    this.signature.once("close", function () {
      if (!this.secret.writable && this.readable) {
        this.verify();
      }
    }.bind(this));
  }
  B$6.inherits(mt, A$6);
  mt.prototype.verify = function A() {
    try {
      var B = Ga2(this.signature.buffer, this.algorithm, this.key.buffer);
      var Q = Ya2(this.signature.buffer, this.encoding);
      this.emit("done", B, Q);
      this.emit("data", B);
      this.emit("end");
      this.readable = false;
      return B;
    } catch (Z) {
      this.readable = false;
      this.emit("error", Z);
      this.emit("close");
    }
  };
  mt.decode = Ya2;
  mt.isValid = Za2;
  mt.verify = Ga2;
  Ia2.exports = mt;
}