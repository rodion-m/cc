(A = 16, B = Dx0.ALPHA_DIGIT) => {
  let Q = "";
  let {
    length: Z
  } = B;
  let G = new Uint32Array(A);
  PBQ.randomFillSync(G);
  for (let Y = 0; Y < A; Y++) {
    Q += B[G[Y] % Z];
  }
  return Q;
}