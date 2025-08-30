(A, B) => {
  if (B <= A.byteLength) {
    return A;
  }
  let Q = new ArrayBuffer(To0(B));
  new Uint8Array(Q).set(new Uint8Array(A), 0);
  return Q;
}