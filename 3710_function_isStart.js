isStart() {
    if (this.#A === this) {
      return true;
    }
    if (!this.#G?.isStart()) {
      return false;
    }
    if (this.#J === 0) {
      return true;
    }
    let A = this.#G;
    for (let B = 0; B < this.#J; B++) {
      let Q = A.#Z[B];
      if (!(Q instanceof MJ) || Q.type !== "!") {
        return false;
      }
    }
    return true;
  }