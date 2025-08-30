_handleError(A) {
    let B = A && A.code;
    if (A && B !== "ENOENT" && B !== "ENOTDIR" && (!this.options.ignorePermissionErrors || B !== "EPERM" && B !== "EACCES")) {
      this.emit(j3.ERROR, A);
    }
    return A || this.closed;
  }