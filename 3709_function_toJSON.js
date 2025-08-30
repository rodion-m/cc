toJSON() {
    let A = this.type === null ? this.#Z.slice().map(B => typeof B === "string" ? B : B.toJSON()) : [this.type, ...this.#Z.map(B => B.toJSON())];
    if (this.isStart() && !this.type) {
      A.unshift([]);
    }
    if (this.isEnd() && (this === this.#A || this.#A.#F && this.#G?.type === "!")) {
      A.push({});
    }
    return A;
  }