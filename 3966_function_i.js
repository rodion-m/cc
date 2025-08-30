#i(A) {
    this.#l = false;
    let B = this.#c.slice();
    this.#c.length = 0;
    B.forEach(Q => Q(null, A));
  }