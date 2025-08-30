*#T({
    allowStale: A = this.allowStale
  } = {}) {
    if (this.#Y) {
      for (let B = this.#H;;) {
        if (!this.#b(B)) {
          break;
        }
        if (A || !this.#$(B)) {
          yield B;
        }
        if (B === this.#z) {
          break;
        } else {
          B = this.#E[B];
        }
      }
    }
  }