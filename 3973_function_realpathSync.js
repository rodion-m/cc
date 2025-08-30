realpathSync() {
    if (this.#j) {
      return this.#j;
    }
    if ((fH1 | vH1 | U$) & this.#I) {
      return;
    }
    try {
      let A = this.#A.realpathSync(this.fullpath());
      return this.#j = this.resolve(A);
    } catch (A) {
      this.#P();
    }
  }