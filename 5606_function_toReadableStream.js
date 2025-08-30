toReadableStream() {
    let A = this;
    let B;
    return rW0({
      async start() {
        B = A[Symbol.asyncIterator]();
      },
      async pull(Q) {
        try {
          let {
            value: Z,
            done: G
          } = await B.next();
          if (G) {
            return Q.close();
          }
          let Y = S71(`${JSON.stringify(Z)}
`);
          Q.enqueue(Y);
        } catch (Z) {
          Q.error(Z);
        }
      },
      async cancel() {
        await B.return?.();
      }
    });
  }