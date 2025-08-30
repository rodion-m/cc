function _1Q(A, B, Q, Z, G, Y) {
  var I = Q & j1Q;
  var W = rA1(A);
  var J = W.length;
  var X = rA1(B);
  var F = X.length;
  if (J != F && !I) {
    return false;
  }
  var V = J;
  while (V--) {
    var K = W[V];
    if (!(I ? K in B : k1Q.call(B, K))) {
      return false;
    }
  }
  var H = Y.get(A);
  var z = Y.get(B);
  if (H && z) {
    return H == B && z == A;
  }
  var D = true;
  Y.set(A, B);
  Y.set(B, A);
  var C = I;
  while (++V < J) {
    K = W[V];
    var w = A[K];
    var L = B[K];
    if (Z) {
      var N = I ? Z(L, w, K, B, A, Y) : Z(w, L, K, A, B, Y);
    }
    if (!(N === undefined ? w === L || G(w, L, Q, Z, Y) : N)) {
      D = false;
      break;
    }
    C ||= K == "constructor";
  }
  if (D && !C) {
    var T = A.constructor;
    var M = B.constructor;
    if (T != M && "constructor" in A && "constructor" in B && (typeof T != "function" || !(T instanceof T) || typeof M != "function" || !(M instanceof M))) {
      D = false;
    }
  }
  Y.delete(A);
  Y.delete(B);
  return D;
}