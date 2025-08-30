*rvalues() {
    for (let A of this.#P()) {
      if (this.#W[A] !== undefined && !this.#K(this.#W[A])) {
        yield this.#W[A];
      }
    }
  }