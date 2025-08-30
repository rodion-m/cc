toString() {
    if (this.#V !== undefined) {
      return this.#V;
    }
    if (!this.type) {
      return this.#V = this.#Z.map(A => String(A)).join("");
    } else {
      return this.#V = this.type + "(" + this.#Z.map(A => String(A)).join("|") + ")";
    }
  }