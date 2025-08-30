function joB(A, B, Q) {
  var Z = A == null ? undefined : Tj(A, B);
  if (Z === undefined) {
    return Q;
  } else {
    return Z;
  }
}