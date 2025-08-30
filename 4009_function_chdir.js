chdir(A = this.cwd) {
    let B = this.cwd;
    this.cwd = typeof A === "string" ? this.cwd.resolve(A) : A;
    this.cwd[$8A](B);
  }