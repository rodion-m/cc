match(A, B = this.partial) {
    this.debug("match", A, this.pattern);
    if (this.comment) {
      return false;
    }
    if (this.empty) {
      return A === "";
    }
    if (A === "/" && B) {
      return true;
    }
    let Q = this.options;
    if (this.isWindows) {
      A = A.split("\\").join("/");
    }
    let Z = this.slashSplit(A);
    this.debug(this.pattern, "split", Z);
    let G = this.set;
    this.debug(this.pattern, "set", G);
    let Y = Z[Z.length - 1];
    if (!Y) {
      for (let I = Z.length - 2; !Y && I >= 0; I--) {
        Y = Z[I];
      }
    }
    for (let I = 0; I < G.length; I++) {
      let W = G[I];
      let J = Z;
      if (Q.matchBase && W.length === 1) {
        J = [Y];
      }
      if (this.matchOne(J, W, B)) {
        if (Q.flipNegate) {
          return true;
        }
        return !this.negate;
      }
    }
    if (Q.flipNegate) {
      return false;
    }
    return this.negate;
  }