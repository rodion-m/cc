basename(A = this.cwd) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    }
    return A.name;
  }