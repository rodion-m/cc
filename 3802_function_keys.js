*keys() {
    for (let A of this.#T()) {
      let B = this.#V[A];
      if (B !== undefined && !this.#K(this.#W[A])) {
        yield B;
      }
    }
  }