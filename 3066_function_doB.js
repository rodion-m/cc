function doB(A, B, Q) {
  var Z = -1;
  var G = A.length;
  if (B < 0) {
    B = -B > G ? 0 : G + B;
  }
  Q = Q > G ? G : Q;
  if (Q < 0) {
    Q += G;
  }
  G = B > Q ? 0 : Q - B >>> 0;
  B >>>= 0;
  var Y = Array(G);
  while (++Z < G) {
    Y[Z] = A[Z + B];
  }
  return Y;
}