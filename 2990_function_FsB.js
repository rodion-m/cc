function FsB(A, B) {
  var Q = -1;
  var Z = A.length;
  B ||= Array(Z);
  while (++Q < Z) {
    B[Q] = A[Q];
  }
  return B;
}