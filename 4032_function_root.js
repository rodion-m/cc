root() {
    let A = this.#A[0];
    if (typeof A === "string" && this.isAbsolute() && this.#Q === 0) {
      return A;
    } else {
      return "";
    }
  }