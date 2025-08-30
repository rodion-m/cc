has(A, B = {}) {
    let {
      updateAgeOnHas: Q = this.updateAgeOnHas,
      status: Z
    } = B;
    let G = this.#X.get(A);
    if (G !== undefined) {
      let Y = this.#W[G];
      if (this.#K(Y) && Y.__staleWhileFetching === undefined) {
        return false;
      }
      if (!this.#$(G)) {
        if (Q) {
          this.#R(G);
        }
        if (Z) {
          Z.has = "hit";
          this.#I(Z, G);
        }
        return true;
      } else if (Z) {
        Z.has = "stale";
        this.#I(Z, G);
      }
    } else if (Z) {
      Z.has = "miss";
    }
    return false;
  }