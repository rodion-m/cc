stream() {
    let A = this.path;
    if (A.isUnknown()) {
      A.lstat().then(() => {
        this.walkCB(A, this.patterns, () => this.results.end());
      });
    } else {
      this.walkCB(A, this.patterns, () => this.results.end());
    }
    return this.results;
  }