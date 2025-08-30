filterDir(A) {
    return this.fsw._isntIgnored(this.entryPath(A), A.stats);
  }