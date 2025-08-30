readdirSync() {
    if (!this.canReaddir()) {
      return [];
    }
    let A = this.children();
    if (this.calledReaddir()) {
      return A.slice(0, A.provisional);
    }
    let B = this.fullpath();
    try {
      for (let Q of this.#A.readdirSync(B, {
        withFileTypes: true
      })) {
        this.#g(Q, A);
      }
      this.#x(A);
    } catch (Q) {
      this.#f(Q.code);
      A.provisional = 0;
    }
    return A.slice(0, A.provisional);
  }