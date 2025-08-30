(A, B, Q, Z) => {
  let G = E9Q(A, B);
  let Y = 0;
  let I;
  let W = J => {
    if (!I) {
      I = true;
      if (Z) {
        Z(J);
      }
    }
  };
  return new ReadableStream({
    async pull(J) {
      try {
        let {
          done: X,
          value: F
        } = await G.next();
        if (X) {
          W();
          J.close();
          return;
        }
        let V = F.byteLength;
        if (Q) {
          let K = Y += V;
          Q(K);
        }
        J.enqueue(new Uint8Array(F));
      } catch (X) {
        W(X);
        throw X;
      }
    },
    cancel(J) {
      W(J);
      return G.return();
    }
  }, {
    highWaterMark: 2
  });
}