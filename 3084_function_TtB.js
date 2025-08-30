function TtB(A, B) {
  var Q = -1;
  var Z = A == null ? 0 : A.length;
  var G = 0;
  var Y = [];
  while (++Q < Z) {
    var I = A[Q];
    if (B(I, Q, A)) {
      Y[G++] = I;
    }
  }
  return Y;
}