async call(A, B) {
    let {
      abortController: Q,
      messages: Z
    } = B;
    if (Z.length === 0) {
      throw new Error("No messages to compact");
    }
    let G = A.trim();
    try {
      let I = (await Ev(Z)).messages;
      let W = await Hb1(I, B, false, G);
      PV.cache.clear?.();
      sW.cache.clear?.();
      let J = [...(B.options.verbose ? [] : ["(ctrl+r to see full summary)"]), ...(W.userDisplayMessage ? [W.userDisplayMessage] : [])];
      return o1.dim("Compacted " + J.join(`
`));
    } catch (Y) {
      if (Q.signal.aborted) {
        throw new Error("Compaction canceled.");
      } else if (Y instanceof Error && Y.message === jY1) {
        throw new Error(jY1);
      } else {
        w1(Y instanceof Error ? Y : new Error(String(Y)));
        throw new Error(`Error during compaction: ${Y}`);
      }
    }
  }