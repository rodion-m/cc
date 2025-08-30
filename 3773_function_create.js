static create(A) {
    let B = A8A(A);
    if (!B) {
      return [];
    }
    Yi.#A = true;
    let Q = new Yi(A, B);
    Yi.#A = false;
    return Q;
  }