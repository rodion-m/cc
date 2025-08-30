*rkeys() {
    for (let A of this.#P()) {
      let B = this.#V[A];
      if (B !== undefined && !this.#K(this.#W[A])) {
        yield B;
      }
    }
  }