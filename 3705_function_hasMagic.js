get hasMagic() {
    if (this.#B !== undefined) {
      return this.#B;
    }
    for (let A of this.#Z) {
      if (typeof A === "string") {
        continue;
      }
      if (A.type || A.hasMagic) {
        return this.#B = true;
      }
    }
    return this.#B;
  }