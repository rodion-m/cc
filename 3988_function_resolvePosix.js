resolvePosix(...A) {
    let B = "";
    for (let G = A.length - 1; G >= 0; G--) {
      let Y = A[G];
      if (!Y || Y === ".") {
        continue;
      }
      B = B ? `${Y}/${B}` : Y;
      if (this.isAbsolute(Y)) {
        break;
      }
    }
    let Q = this.#B.get(B);
    if (Q !== undefined) {
      return Q;
    }
    let Z = this.cwd.resolve(B).fullpathPosix();
    this.#B.set(B, Z);
    return Z;
  }