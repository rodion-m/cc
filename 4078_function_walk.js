async walk() {
    if (this.signal?.aborted) {
      throw this.signal.reason;
    }
    if (this.path.isUnknown()) {
      await this.path.lstat();
    }
    await new Promise((A, B) => {
      this.walkCB(this.path, this.patterns, () => {
        if (this.signal?.aborted) {
          B(this.signal.reason);
        } else {
          A(this.matches);
        }
      });
    });
    return this.matches;
  }