async fetchWithTimeout(A, B, Q, Z) {
    let {
      signal: G,
      method: Y,
      ...I
    } = B || {};
    if (G) {
      G.addEventListener("abort", () => Z.abort());
    }
    let W = setTimeout(() => Z.abort(), Q);
    let J = globalThis.ReadableStream && I.body instanceof globalThis.ReadableStream || typeof I.body === "object" && I.body !== null && Symbol.asyncIterator in I.body;
    let X = {
      signal: Z.signal,
      ...(J ? {
        duplex: "half"
      } : {}),
      method: "GET",
      ...I
    };
    if (Y) {
      X.method = Y.toUpperCase();
    }
    try {
      return await this.fetch.call(undefined, A, X);
    } finally {
      clearTimeout(W);
    }
  }