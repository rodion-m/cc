*values() {
    for (let A of this.#T()) {
      if (this.#W[A] !== undefined && !this.#K(this.#W[A])) {
        yield this.#W[A];
      }
    }
  }