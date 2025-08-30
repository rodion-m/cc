(Md5, q_0) => {
  var $2Q = "Function.prototype.bind called on incompatible ";
  var w2Q = Object.prototype.toString;
  var q2Q = Math.max;
  var N2Q = "[object Function]";
  var w_0 = function A(B, Q) {
    var Z = [];
    for (var G = 0; G < B.length; G += 1) {
      Z[G] = B[G];
    }
    for (var Y = 0; Y < Q.length; Y += 1) {
      Z[Y + B.length] = Q[Y];
    }
    return Z;
  };
  var L2Q = function A(B, Q) {
    var Z = [];
    for (var G = Q || 0, Y = 0; G < B.length; G += 1, Y += 1) {
      Z[Y] = B[G];
    }
    return Z;
  };
  function M2Q(A, B) {
    var Q = "";
    for (var Z = 0; Z < A.length; Z += 1) {
      Q += A[Z];
      if (Z + 1 < A.length) {
        Q += B;
      }
    }
    return Q;
  }
  q_0.exports = function A(B) {
    var Q = this;
    if (typeof Q !== "function" || w2Q.apply(Q) !== N2Q) {
      throw new TypeError($2Q + Q);
    }
    var Z = L2Q(arguments, 1);
    var G;
    function Y() {
      if (this instanceof G) {
        var F = Q.apply(this, w_0(Z, arguments));
        if (Object(F) === F) {
          return F;
        }
        return this;
      }
      return Q.apply(B, w_0(Z, arguments));
    }
    var I = q2Q(0, Q.length - Z.length);
    var W = [];
    for (var J = 0; J < I; J++) {
      W[J] = "$" + J;
    }
    G = Function("binder", "return function (" + M2Q(W, ",") + "){ return binder.apply(this,arguments); }")(Y);
    if (Q.prototype) {
      var X = function F() {};
      X.prototype = Q.prototype;
      G.prototype = new X();
      X.prototype = null;
    }
    return G;
  };
}