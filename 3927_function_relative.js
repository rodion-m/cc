relative() {
    if (this.isCWD) {
      return "";
    }
    if (this.#S !== undefined) {
      return this.#S;
    }
    let A = this.name;
    let B = this.parent;
    if (!B) {
      return this.#S = this.name;
    }
    let Q = B.relative();
    return Q + (!Q || !B.parent ? "" : this.sep) + A;
  }