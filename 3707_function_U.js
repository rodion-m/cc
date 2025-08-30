#U() {
    if (this !== this.#A) {
      throw new Error("should only call on root");
    }
    if (this.#F) {
      return this;
    }
    this.toString();
    this.#F = true;
    let A;
    while (A = this.#Y.pop()) {
      if (A.type !== "!") {
        continue;
      }
      let B = A;
      let Q = B.#G;
      while (Q) {
        for (let Z = B.#J + 1; !Q.type && Z < Q.#Z.length; Z++) {
          for (let G of A.#Z) {
            if (typeof G === "string") {
              throw new Error("string part in extglob AST??");
            }
            G.copyIn(Q.#Z[Z]);
          }
        }
        B = Q;
        Q = B.#G;
      }
    }
    return this;
  }