resolve(A) {
    if (!A) {
      return this;
    }
    let B = this.getRootString(A);
    let Z = A.substring(B.length).split(this.splitSep);
    if (B) {
      return this.getRoot(B).#_(Z);
    } else {
      return this.#_(Z);
    }
  }