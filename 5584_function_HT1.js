function HT1(A) {
  let B = Symbol.asyncIterator in A ? A[Symbol.asyncIterator]() : A[Symbol.iterator]();
  return rW0({
    start() {},
    async pull(Q) {
      let {
        done: Z,
        value: G
      } = await B.next();
      if (Z) {
        Q.close();
      } else {
        Q.enqueue(G);
      }
    },
    async cancel() {
      await B.return?.();
    }
  });
}