dump() {
    let A = [];
    for (let B of this.#T({
      allowStale: true
    })) {
      let Q = this.#V[B];
      let Z = this.#W[B];
      let G = this.#K(Z) ? Z.__staleWhileFetching : Z;
      if (G === undefined || Q === undefined) {
        continue;
      }
      let Y = {
        value: G
      };
      if (this.#w && this.#O) {
        Y.ttl = this.#w[B];
        let I = Gi.now() - this.#O[B];
        Y.start = Math.floor(Date.now() - I);
      }
      if (this.#M) {
        Y.size = this.#M[B];
      }
      A.unshift([Q, Y]);
    }
    return A;
  }