static fromGlob(A, B = {}) {
    let Q = new MJ(null, undefined, B);
    MJ.#E(A, Q, 0, B);
    return Q;
  }