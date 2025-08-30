readdirSync(A = this.cwd, B = {
    withFileTypes: true
  }) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A;
      A = this.cwd;
    }
    let {
      withFileTypes: Q = true
    } = B;
    if (!A.canReaddir()) {
      return [];
    } else if (Q) {
      return A.readdirSync();
    } else {
      return A.readdirSync().map(Z => Z.name);
    }
  }