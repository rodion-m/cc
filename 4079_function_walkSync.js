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