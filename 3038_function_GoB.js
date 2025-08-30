function GoB(A, B) {
  var Q = A.length;
  while (Q--) {
    if (jq(A[Q][0], B)) {
      return Q;
    }
  }
  return -1;
}