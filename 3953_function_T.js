#T() {
    let A = this.children();
    A.provisional = 0;
    for (let B of A) {
      B.#v();
    }
  }