(A, B) => {
  if (B <= A.maxByteLength) {
    A.resize(B);
    return A;
  }
  let Q = new ArrayBuffer(B, {
    maxByteLength: To0(B)
  });
  new Uint8Array(Q).set(new Uint8Array(A), 0);
  return Q;
}