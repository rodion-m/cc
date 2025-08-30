#x(A) {
    this.#I |= ls1;
    for (let B = A.provisional; B < A.length; B++) {
      let Q = A[B];
      if (Q) {
        Q.#v();
      }
    }
  }