function NsB(A, B, Q) {
  var Z = Q - 1;
  var G = A.length;
  while (++Z < G) {
    if (A[Z] === B) {
      return Z;
    }
  }
  return -1;
}