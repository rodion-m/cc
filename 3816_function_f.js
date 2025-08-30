#f(A) {
    let B = this.#z;
    let Q = this.#V[B];
    let Z = this.#W[B];
    if (this.#N && this.#K(Z)) {
      Z.__abortController.abort(new Error("evicted"));
    } else if (this.#q || this.#D) {
      if (this.#q) {
        this.#Q?.(Z, Q, "evict");
      }
      if (this.#D) {
        this.#C?.push([Z, Q, "evict"]);
      }
    }
    this.#_(B);
    if (A) {
      this.#V[B] = undefined;
      this.#W[B] = undefined;
      this.#L.push(B);
    }
    if (this.#Y === 1) {
      this.#z = this.#H = 0;
      this.#L.length = 0;
    } else {
      this.#z = this.#U[B];
    }
    this.#X.delete(Q);
    this.#Y--;
    return B;
  }