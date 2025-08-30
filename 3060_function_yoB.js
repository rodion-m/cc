function yoB(A, B) {
  var Q = -1;
  var Z = B.length;
  var G = A.length;
  while (++Q < Z) {
    A[G + Q] = B[Q];
  }
  return A;
}