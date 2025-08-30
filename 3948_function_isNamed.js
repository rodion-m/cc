isNamed(A) {
    if (!this.nocase) {
      return this.#w === qQ1(A);
    } else {
      return this.#w === bH1(A);
    }
  }