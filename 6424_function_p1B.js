function p1B(A, B) {
  var Q;
  if (!A || !B || A[A.length - 1] != B[B.length - 1]) {
    return "";
  }
  for (Q = 0; Q < A.length && Q < B.length; Q++) {
    if (A[A.length - (Q + 1)] != B[B.length - (Q + 1)]) {
      return A.slice(-Q);
    }
  }
  return A.slice(-Q);
}