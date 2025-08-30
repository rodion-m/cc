#z(A) {
    return this.#Z.map(B => {
      if (typeof B === "string") {
        throw new Error("string type in extglob ast??");
      }
      let [Q, Z, G, Y] = B.toRegExpSource(A);
      this.#Q = this.#Q || Y;
      return Q;
    }).filter(B => !this.isStart() || !this.isEnd() || !!B).join("|");
  }