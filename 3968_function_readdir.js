async readdir() {
    if (!this.canReaddir()) {
      return [];
    }
    let A = this.children();
    if (this.calledReaddir()) {
      return A.slice(0, A.provisional);
    }
    let B = this.fullpath();
    if (this.#d) {
      await this.#d;
    } else {
      let Q = () => {};
      this.#d = new Promise(Z => Q = Z);
      try {
        for (let Z of await this.#A.promises.readdir(B, {
          withFileTypes: true
        })) {
          this.#g(Z, A);
        }
        this.#x(A);
      } catch (Z) {
        this.#f(Z.code);
        A.provisional = 0;
      }
      this.#d = undefined;
      Q();
    }
    return A.slice(0, A.provisional);
  }