find(A, B = {}) {
    for (let Q of this.#T()) {
      let Z = this.#W[Q];
      let G = this.#K(Z) ? Z.__staleWhileFetching : Z;
      if (G === undefined) {
        continue;
      }
      if (A(G, this.#V[Q], this)) {
        return this.get(this.#V[Q], B);
      }
    }
  }