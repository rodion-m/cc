function vaB(A, B) {
  var Q = -1;
  var Z = A == null ? 0 : A.length;
  var G = Array(Z);
  while (++Q < Z) {
    G[Q] = B(A[Q], Q, A);
  }
  return G;
}