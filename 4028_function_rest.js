rest() {
    if (this.#G !== undefined) {
      return this.#G;
    }
    if (!this.hasMore()) {
      return this.#G = null;
    }
    this.#G = new Ji(this.#A, this.#B, this.#Q + 1, this.#Z);
    this.#G.#X = this.#X;
    this.#G.#F = this.#F;
    this.#G.#Y = this.#Y;
    return this.#G;
  }