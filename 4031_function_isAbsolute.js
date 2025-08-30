isAbsolute() {
    let A = this.#A;
    if (this.#X !== undefined) {
      return this.#X;
    } else {
      return this.#X = A[0] === "" && A.length > 1 || this.isDrive() || this.isUNC();
    }
  }