[$8A](A) {
    if (A === this) {
      return;
    }
    A.isCWD = false;
    this.isCWD = true;
    let B = new Set([]);
    let Q = [];
    let Z = this;
    while (Z && Z.parent) {
      B.add(Z);
      Z.#S = Q.join(this.sep);
      Z.#R = Q.join("/");
      Z = Z.parent;
      Q.push("..");
    }
    Z = A;
    while (Z && Z.parent && !B.has(Z)) {
      Z.#S = undefined;
      Z.#R = undefined;
      Z = Z.parent;
    }
  }