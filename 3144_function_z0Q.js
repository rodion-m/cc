function z0Q(A, B, Q) {
  var Z = -1;
  var G = A == null ? 0 : A.length;
  while (++Z < G) {
    if (Q(B, A[Z])) {
      return true;
    }
  }
  return false;
}