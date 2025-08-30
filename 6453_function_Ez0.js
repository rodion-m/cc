function Ez0(A, B) {
  if (B == null || B > A.length) {
    B = A.length;
  }
  for (var Q = 0, Z = new Array(B); Q < B; Q++) {
    Z[Q] = A[Q];
  }
  return Z;
}