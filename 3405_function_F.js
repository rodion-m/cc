#F(A) {
    if (!DK1(this.#Q)) {
      return 0;
    }
    this.#Q.exitCode = A || 0;
    this.#B.emit("exit", this.#Q.exitCode, null);
    return this.#G.call(this.#Q, this.#Q.exitCode);
  }