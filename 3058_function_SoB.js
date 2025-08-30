function SoB(A, B) {
  B = nD(B, A);
  var Q = 0;
  var Z = B.length;
  while (A != null && Q < Z) {
    A = A[aD(B[Q++])];
  }
  if (Q && Q == Z) {
    return A;
  } else {
    return undefined;
  }
}