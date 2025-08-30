unload() {
    if (!this.#Y) {
      return;
    }
    this.#Y = false;
    ff.forEach(A => {
      let B = this.#J[A];
      if (!B) {
        throw new Error("Listener not defined for signal: " + A);
      }
      try {
        this.#Q.removeListener(A, B);
      } catch (Q) {}
    });
    this.#Q.emit = this.#Z;
    this.#Q.reallyExit = this.#G;
    this.#B.count -= 1;
  }