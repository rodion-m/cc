#X(A, ...B) {
    let Q = this.#Z;
    if (A === "exit" && DK1(this.#Q)) {
      if (typeof B[0] === "number") {
        this.#Q.exitCode = B[0];
      }
      let Z = Q.call(this.#Q, A, ...B);
      this.#B.emit("exit", this.#Q.exitCode, null);
      return Z;
    } else {
      return Q.call(this.#Q, A, ...B);
    }
  }