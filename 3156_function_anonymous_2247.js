function (A, B) {
  var Q = {};
  if (A == null) {
    return Q;
  }
  var Z = false;
  B = Tc(B, function (Y) {
    Y = nD(Y, A);
    Z ||= Y.length > 1;
    return Y;
  });
  pD(A, vJ1(A), Q);
  if (Z) {
    Q = mJ1(Q, T0Q | P0Q | S0Q, hy0);
  }
  var G = B.length;
  while (G--) {
    fy0(Q, B[G]);
  }
  return Q;
}