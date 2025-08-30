function y0Q(A, B, Q, Z) {
  if (!t3(A)) {
    return A;
  }
  B = nD(B, A);
  var G = -1;
  var Y = B.length;
  var I = Y - 1;
  var W = A;
  while (W != null && ++G < Y) {
    var J = aD(B[G]);
    var X = Q;
    if (J === "__proto__" || J === "constructor" || J === "prototype") {
      return A;
    }
    if (G != I) {
      var F = W[J];
      X = Z ? Z(F, J, W) : undefined;
      if (X === undefined) {
        X = t3(F) ? F : wj(B[G + 1]) ? [] : {};
      }
    }
    Nj(W, J, X);
    W = W[J];
  }
  return A;
}