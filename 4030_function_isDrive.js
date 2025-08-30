isDrive() {
    let A = this.#A;
    if (this.#Y !== undefined) {
      return this.#Y;
    } else {
      return this.#Y = this.#Z === "win32" && this.#Q === 0 && this.length > 1 && typeof A[0] === "string" && /^[a-z]:$/i.test(A[0]);
    }
  }