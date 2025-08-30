#m(A) {
    for (let B of this.#P({
      allowStale: true
    })) {
      let Q = this.#W[B];
      if (this.#K(Q)) {
        Q.__abortController.abort(new Error("deleted"));
      } else {
        let Z = this.#V[B];
        if (this.#q) {
          this.#Q?.(Q, Z, A);
        }
        if (this.#D) {
          this.#C?.push([Q, Z, A]);
        }
      }
    }
    this.#X.clear();
    this.#W.fill(undefined);
    this.#V.fill(undefined);
    if (this.#w && this.#O) {
      this.#w.fill(0);
      this.#O.fill(0);
    }
    if (this.#M) {
      this.#M.fill(0);
    }
    this.#z = 0;
    this.#H = 0;
    this.#L.length = 0;
    this.#F = 0;
    this.#Y = 0;
    if (this.#D && this.#C) {
      let B = this.#C;
      let Q;
      while (Q = B?.shift()) {
        this.#Z?.(...Q);
      }
    }
  }