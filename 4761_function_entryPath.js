entryPath(A) {
    return X6.join(this.watchPath, X6.relative(this.watchPath, A.fullPath));
  }