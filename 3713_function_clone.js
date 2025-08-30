clone(A) {
    let B = new MJ(this.type, A);
    for (let Q of this.#Z) {
      B.copyIn(Q);
    }
    return B;
  }