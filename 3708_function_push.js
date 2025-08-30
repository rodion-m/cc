push(...A) {
    for (let B of A) {
      if (B === "") {
        continue;
      }
      if (typeof B !== "string" && (!(B instanceof MJ) || B.#G !== this)) {
        throw new Error("invalid part: " + B);
      }
      this.#Z.push(B);
    }
  }