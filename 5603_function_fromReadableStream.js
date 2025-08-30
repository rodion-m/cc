static fromReadableStream(A, B, Q) {
    let Z = false;
    async function* G() {
      let I = new p_();
      let W = P71(A);
      for await (let J of W) {
        for (let X of I.decode(J)) {
          yield X;
        }
      }
      for (let J of I.flush()) {
        yield J;
      }
    }
    async function* Y() {
      if (Z) {
        throw new LQ("Cannot iterate over a consumed stream, use `.tee()` to split the stream.");
      }
      Z = true;
      let I = false;
      try {
        for await (let W of G()) {
          if (I) {
            continue;
          }
          if (W) {
            yield JSON.parse(W);
          }
        }
        I = true;
      } catch (W) {
        if (VP(W)) {
          return;
        }
        throw W;
      } finally {
        if (!I) {
          B.abort();
        }
      }
    }
    return new XV(Y, B, Q);
  }