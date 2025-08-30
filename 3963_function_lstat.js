async lstat() {
    if ((this.#I & U$) === 0) {
      try {
        this.#p(await this.#A.promises.lstat(this.fullpath()));
        return this;
      } catch (A) {
        this.#h(A.code);
      }
    }
  }