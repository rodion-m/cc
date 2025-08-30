function csB(A, B) {
  var Q = -1;
  var Z = Array(A);
  while (++Q < A) {
    Z[Q] = B(Q);
  }
  return Z;
}