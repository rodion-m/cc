({
  convertedChunk: A,
  state: B,
  getSize: Q,
  truncateChunk: Z,
  addChunk: G,
  maxBuffer: Y
}) => {
  let I = Q(A);
  let W = B.length + I;
  if (W <= Y) {
    qo0(A, B, G, W);
    return;
  }
  let J = Z(A, Y - B.length);
  if (J !== undefined) {
    qo0(J, B, G, Y);
  }
  throw new Ai1();
}