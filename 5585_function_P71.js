function P71(A) {
  if (A[Symbol.asyncIterator]) {
    return A;
  }
  let B = A.getReader();
  return {
    async next() {
      try {
        let Q = await B.read();
        if (Q?.done) {
          B.releaseLock();
        }
        return Q;
      } catch (Q) {
        B.releaseLock();
        throw Q;
      }
    },
    async return() {
      let Q = B.cancel();
      B.releaseLock();
      await Q;
      return {
        done: true,
        value: undefined
      };
    },
    [Symbol.asyncIterator]() {
      return this;
    }
  };
}