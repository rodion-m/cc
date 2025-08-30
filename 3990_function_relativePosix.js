relativePosix(A = this.cwd) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    }
    return A.relativePosix();
  }