function l1B(A, B) {
  var Q;
  for (Q = 0; Q < A.length && Q < B.length; Q++) {
    if (A[Q] != B[Q]) {
      return A.slice(0, Q);
    }
  }
  return A.slice(0, Q);
}