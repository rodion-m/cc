peek(A, B = {}) {
    let {
      allowStale: Q = this.allowStale
    } = B;
    let Z = this.#X.get(A);
    if (Z === undefined || !Q && this.#$(Z)) {
      return;
    }
    let G = this.#W[Z];
    if (this.#K(G)) {
      return G.__staleWhileFetching;
    } else {
      return G;
    }
  }