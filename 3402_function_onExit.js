onExit(A, B) {
    if (!DK1(this.#Q)) {
      return () => {};
    }
    if (this.#Y === false) {
      this.load();
    }
    let Q = B?.alwaysLast ? "afterExit" : "exit";
    this.#B.on(Q, A);
    return () => {
      this.#B.removeListener(Q, A);
      if (this.#B.listeners.exit.length === 0 && this.#B.listeners.afterExit.length === 0) {
        this.unload();
      }
    };
  }