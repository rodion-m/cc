async (A, {
  init: B,
  convertChunk: Q,
  getSize: Z,
  truncateChunk: G,
  addChunk: Y,
  getFinalChunk: I,
  finalize: W
}, {
  maxBuffer: J = Number.POSITIVE_INFINITY
} = {}) => {
  if (!zbQ(A)) {
    throw new Error("The first argument must be a Readable, a ReadableStream, or an async iterable.");
  }
  let X = B();
  X.length = 0;
  try {
    for await (let F of A) {
      let V = DbQ(F);
      let K = Q[V](F, X);
      Lo0({
        convertedChunk: K,
        state: X,
        getSize: Z,
        truncateChunk: G,
        addChunk: Y,
        maxBuffer: J
      });
    }
    HbQ({
      state: X,
      convertChunk: Q,
      getSize: Z,
      truncateChunk: G,
      addChunk: Y,
      getFinalChunk: I,
      maxBuffer: J
    });
    return W(X);
  } catch (F) {
    F.bufferedData = W(X);
    throw F;
  }
}