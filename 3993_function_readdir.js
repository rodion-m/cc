async readdir(A = this.cwd, B = {
    withFileTypes: true
  }) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A;
      A = this.cwd;
    }
    let {
      withFileTypes: Q
    } = B;
    if (!A.canReaddir()) {
      return [];
    } else {
      let Z = await A.readdir();
      if (Q) {
        return Z;
      } else {
        return Z.map(G => G.name);
      }
    }
  }