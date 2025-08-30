(Ig8, fj2) => {
  var aB6 = "Expected a function";
  var vj2 = NaN;
  var sB6 = "[object Symbol]";
  var rB6 = /^\s+|\s+$/g;
  var oB6 = /^[-+]0x[0-9a-f]+$/i;
  var tB6 = /^0b[01]+$/i;
  var eB6 = /^0o[0-7]+$/i;
  var AQ6 = parseInt;
  var BQ6 = typeof global == "object" && global && global.Object === Object && global;
  var QQ6 = typeof self == "object" && self && self.Object === Object && self;
  var ZQ6 = BQ6 || QQ6 || Function("return this")();
  var GQ6 = Object.prototype;
  var YQ6 = GQ6.toString;
  var IQ6 = Math.max;
  var WQ6 = Math.min;
  function hW0() {
    return ZQ6.Date.now();
  }
  function JQ6(A, B, Q) {
    var Z;
    var G;
    var Y;
    var I;
    var W;
    var J;
    var X = 0;
    var F = false;
    var V = false;
    var K = true;
    if (typeof A != "function") {
      throw new TypeError(aB6);
    }
    B = bj2(B) || 0;
    if (gW0(Q)) {
      F = !!Q.leading;
      V = "maxWait" in Q;
      Y = V ? IQ6(bj2(Q.maxWait) || 0, B) : Y;
      K = "trailing" in Q ? !!Q.trailing : K;
    }
    function H(P) {
      var _ = Z;
      var b = G;
      Z = G = undefined;
      X = P;
      I = A.apply(b, _);
      return I;
    }
    function z(P) {
      X = P;
      W = setTimeout(w, B);
      if (F) {
        return H(P);
      } else {
        return I;
      }
    }
    function D(P) {
      var _ = P - J;
      var b = P - X;
      var j = B - _;
      if (V) {
        return WQ6(j, Y - b);
      } else {
        return j;
      }
    }
    function C(P) {
      var _ = P - J;
      var b = P - X;
      return J === undefined || _ >= B || _ < 0 || V && b >= Y;
    }
    function w() {
      var P = hW0();
      if (C(P)) {
        return L(P);
      }
      W = setTimeout(w, D(P));
    }
    function L(P) {
      W = undefined;
      if (K && Z) {
        return H(P);
      }
      Z = G = undefined;
      return I;
    }
    function N() {
      if (W !== undefined) {
        clearTimeout(W);
      }
      X = 0;
      Z = J = G = W = undefined;
    }
    function T() {
      if (W === undefined) {
        return I;
      } else {
        return L(hW0());
      }
    }
    function M() {
      var P = hW0();
      var _ = C(P);
      Z = arguments;
      G = this;
      J = P;
      if (_) {
        if (W === undefined) {
          return z(J);
        }
        if (V) {
          W = setTimeout(w, B);
          return H(J);
        }
      }
      if (W === undefined) {
        W = setTimeout(w, B);
      }
      return I;
    }
    M.cancel = N;
    M.flush = T;
    return M;
  }
  function gW0(A) {
    var B = typeof A;
    return !!A && (B == "object" || B == "function");
  }
  function XQ6(A) {
    return !!A && typeof A == "object";
  }
  function FQ6(A) {
    return typeof A == "symbol" || XQ6(A) && YQ6.call(A) == sB6;
  }
  function bj2(A) {
    if (typeof A == "number") {
      return A;
    }
    if (FQ6(A)) {
      return vj2;
    }
    if (gW0(A)) {
      var B = typeof A.valueOf == "function" ? A.valueOf() : A;
      A = gW0(B) ? B + "" : B;
    }
    if (typeof A != "string") {
      if (A === 0) {
        return A;
      } else {
        return +A;
      }
    }
    A = A.replace(rB6, "");
    var Q = tB6.test(A);
    if (Q || eB6.test(A)) {
      return AQ6(A.slice(2), Q ? 2 : 8);
    } else if (oB6.test(A)) {
      return vj2;
    } else {
      return +A;
    }
  }
  fj2.exports = JQ6;
}