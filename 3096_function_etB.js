function etB(A, B) {
  var Q = B ? pc(A.buffer) : A.buffer;
  return new A.constructor(Q, A.byteOffset, A.byteLength);
}