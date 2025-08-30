*entries() {
    for (let A of this.#T()) {
      if (this.#W[A] !== undefined && this.#V[A] !== undefined && !this.#K(this.#W[A])) {
        yield [this.#V[A], this.#W[A]];
      }
    }
  }