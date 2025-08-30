async readlink() {
    let A = this.#$;
    if (A) {
      return A;
    }
    if (!this.canReadlink()) {
      return;
    }
    if (!this.parent) {
      return;
    }
    try {
      let B = await this.#A.promises.readlink(this.fullpath());
      let Q = (await this.parent.realpath())?.resolve(B);
      if (Q) {
        return this.#$ = Q;
      }
    } catch (B) {
      this.#K(B.code);
      return;
    }
  }