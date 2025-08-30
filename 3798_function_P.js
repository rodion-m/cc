*#P({
    allowStale: A = this.allowStale
  } = {}) {
    if (this.#Y) {
      for (let B = this.#z;;) {
        if (!this.#b(B)) {
          break;
        }
        if (A || !this.#$(B)) {
          yield B;
        }
        if (B === this.#H) {
          break;
        } else {
          B = this.#U[B];
        }
      }
    }
  }