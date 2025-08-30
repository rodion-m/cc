async realpath(A = this.cwd, {
    withFileTypes: B
  } = {
    withFileTypes: false
  }) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A.withFileTypes;
      A = this.cwd;
    }
    let Q = await A.realpath();
    if (B) {
      return Q;
    } else {
      return Q?.fullpath();
    }
  }