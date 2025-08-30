lstatSync() {
    if ((this.#I & U$) === 0) {
      try {
        this.#p(this.#A.lstatSync(this.fullpath()));
        return this;
      } catch (A) {
        this.#h(A.code);
      }
    }
  }