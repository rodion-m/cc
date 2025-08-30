filterPath(A) {
    let {
      stats: B
    } = A;
    if (B && B.isSymbolicLink()) {
      return this.filterDir(A);
    }
    let Q = this.entryPath(A);
    return this.fsw._isntIgnored(Q, B) && this.fsw._hasReadPermissions(B);
  }