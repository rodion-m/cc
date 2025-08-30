children() {
    let A = this.#k.get(this);
    if (A) {
      return A;
    }
    let B = Object.assign([], {
      provisional: 0
    });
    this.#k.set(this, B);
    this.#I &= ~ls1;
    return B;
  }