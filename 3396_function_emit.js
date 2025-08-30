emit(A, B, Q) {
    if (this.emitted[A]) {
      return false;
    }
    this.emitted[A] = true;
    let Z = false;
    for (let G of this.listeners[A]) {
      Z = G(B, Q) === true || Z;
    }
    if (A === "exit") {
      Z = this.emit("afterExit", B, Q) || Z;
    }
    return Z;
  }