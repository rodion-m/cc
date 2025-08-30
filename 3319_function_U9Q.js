function* U9Q(A, B) {
  let Q = A.byteLength;
  if (!B || Q < B) {
    yield A;
    return;
  }
  let Z = 0;
  let G;
  while (Z < Q) {
    G = Z + B;
    yield A.slice(Z, G);
    Z = G;
  }
}