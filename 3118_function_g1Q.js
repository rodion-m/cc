function g1Q(A, B, Q, Z) {
  var G = Q.length;
  var Y = G;
  var I = !Z;
  if (A == null) {
    return !Y;
  }
  A = Object(A);
  while (G--) {
    var W = Q[G];
    if (I && W[2] ? W[1] !== A[W[0]] : !(W[0] in A)) {
      return false;
    }
  }
  while (++G < Y) {
    W = Q[G];
    var J = W[0];
    var X = A[J];
    var F = W[1];
    if (I && W[2]) {
      if (X === undefined && !(J in A)) {
        return false;
      }
    } else {
      var V = new vq();
      if (Z) {
        var K = Z(X, F, J, A, B, V);
      }
      if (!(K === undefined ? nc(F, X, f1Q | h1Q, Z, V) : K)) {
        return false;
      }
    }
  }
  return true;
}