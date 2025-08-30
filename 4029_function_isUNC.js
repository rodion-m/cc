isUNC() {
    let A = this.#A;
    if (this.#F !== undefined) {
      return this.#F;
    } else {
      return this.#F = this.#Z === "win32" && this.#Q === 0 && A[0] === "" && A[1] === "" && typeof A[2] === "string" && !!A[2] && typeof A[3] === "string" && !!A[3];
    }
  }