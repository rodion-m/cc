fullpath() {
    if (this.#N !== undefined) {
      return this.#N;
    }
    let A = this.name;
    let B = this.parent;
    if (!B) {
      return this.#N = this.name;
    }
    let Z = B.fullpath() + (!B.parent ? "" : this.sep) + A;
    return this.#N = Z;
  }