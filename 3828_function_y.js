#y(A, B) {
    let Q = false;
    if (this.#Y !== 0) {
      let Z = this.#X.get(A);
      if (Z !== undefined) {
        Q = true;
        if (this.#Y === 1) {
          this.#m(B);
        } else {
          this.#_(Z);
          let G = this.#W[Z];
          if (this.#K(G)) {
            G.__abortController.abort(new Error("deleted"));
          } else if (this.#q || this.#D) {
            if (this.#q) {
              this.#Q?.(G, A, B);
            }
            if (this.#D) {
              this.#C?.push([G, A, B]);
            }
          }
          this.#X.delete(A);
          this.#V[Z] = undefined;
          this.#W[Z] = undefined;
          if (Z === this.#H) {
            this.#H = this.#E[Z];
          } else if (Z === this.#z) {
            this.#z = this.#U[Z];
          } else {
            let Y = this.#E[Z];
            this.#U[Y] = this.#U[Z];
            let I = this.#U[Z];
            this.#E[I] = this.#E[Z];
          }
          this.#Y--;
          this.#L.push(Z);
        }
      }
    }
    if (this.#D && this.#C?.length) {
      let Z = this.#C;
      let G;
      while (G = Z?.shift()) {
        this.#Z?.(...G);
      }
    }
    return Q;
  }