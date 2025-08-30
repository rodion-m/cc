load() {
    if (this.#Y) {
      return;
    }
    this.#Y = true;
    this.#B.count += 1;
    for (let A of ff) {
      try {
        let B = this.#J[A];
        if (B) {
          this.#Q.on(A, B);
        }
      } catch (B) {}
    }
    this.#Q.emit = (A, ...B) => {
      return this.#X(A, ...B);
    };
    this.#Q.reallyExit = A => {
      return this.#F(A);
    };
  }