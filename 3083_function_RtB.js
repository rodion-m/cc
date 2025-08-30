function RtB(A, B) {
  if (B) {
    return A.slice();
  }
  var Q = A.length;
  var Z = Tj0 ? Tj0(Q) : new A.constructor(Q);
  A.copy(Z);
  return Z;
}