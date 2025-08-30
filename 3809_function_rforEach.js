rforEach(A, B = this) {
    for (let Q of this.#P()) {
      let Z = this.#W[Q];
      let G = this.#K(Z) ? Z.__staleWhileFetching : Z;
      if (G === undefined) {
        continue;
      }
      A.call(B, G, this.#V[Q], this);
    }
  }