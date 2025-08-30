depth() {
    if (this.#q !== undefined) {
      return this.#q;
    }
    if (!this.parent) {
      return this.#q = 0;
    }
    return this.#q = this.parent.depth() + 1;
  }