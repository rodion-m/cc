purgeStale() {
    let A = false;
    for (let B of this.#P({
      allowStale: true
    })) {
      if (this.#$(B)) {
        this.#y(this.#V[B], "expire");
        A = true;
      }
    }
    return A;
  }