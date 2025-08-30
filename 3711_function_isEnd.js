isEnd() {
    if (this.#A === this) {
      return true;
    }
    if (this.#G?.type === "!") {
      return true;
    }
    if (!this.#G?.isEnd()) {
      return false;
    }
    if (!this.type) {
      return this.#G?.isEnd();
    }
    let A = this.#G ? this.#G.#Z.length : 0;
    return this.#J === A - 1;
  }