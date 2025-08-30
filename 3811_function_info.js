info(A) {
    let B = this.#X.get(A);
    if (B === undefined) {
      return;
    }
    let Q = this.#W[B];
    let Z = this.#K(Q) ? Q.__staleWhileFetching : Q;
    if (Z === undefined) {
      return;
    }
    let G = {
      value: Z
    };
    if (this.#w && this.#O) {
      let Y = this.#w[B];
      let I = this.#O[B];
      if (Y && I) {
        let W = Y - (Gi.now() - I);
        G.ttl = W;
        G.start = Date.now();
      }
    }
    if (this.#M) {
      G.size = this.#M[B];
    }
    return G;
  }