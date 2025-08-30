readlinkSync() {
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
      let B = this.#A.readlinkSync(this.fullpath());
      let Q = this.parent.realpathSync()?.resolve(B);
      if (Q) {
        return this.#$ = Q;
      }
    } catch (B) {
      this.#K(B.code);
      return;
    }
  }