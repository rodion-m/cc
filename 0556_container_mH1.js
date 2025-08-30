class mH1 extends rs1 {
  matches = new Set();
  constructor(A, B, Q) {
    super(A, B, Q);
  }
  matchEmit(A) {
    this.matches.add(A);
  }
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
  walkSync() {
    if (this.signal?.aborted) {
      throw this.signal.reason;
    }
    if (this.path.isUnknown()) {
      this.path.lstatSync();
    }
    this.walkCBSync(this.path, this.patterns, () => {
      if (this.signal?.aborted) {
        throw this.signal.reason;
      }
    });
    return this.matches;
  }
}