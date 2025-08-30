function X1Q(A, B) {
  var Q = -1;
  var Z = A == null ? 0 : A.length;
  while (++Q < Z) {
    if (B(A[Q], Q, A)) {
      return true;
    }
  }
  return false;
}