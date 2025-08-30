function p1Q(A, B, Q) {
  B = nD(B, A);
  var Z = -1;
  var G = B.length;
  var Y = false;
  while (++Z < G) {
    var I = aD(B[Z]);
    if (!(Y = A != null && Q(A, I))) {
      break;
    }
    A = A[I];
  }
  if (Y || ++Z != G) {
    return Y;
  }
  G = A == null ? 0 : A.length;
  return !!G && yc(G) && wj(I, G) && (j8(A) || oO(A));
}