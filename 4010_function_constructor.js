constructor(A = process.cwd(), B = {}) {
    let {
      nocase: Q = true
    } = B;
    super(A, is1, "\\", {
      ...B,
      nocase: Q
    });
    this.nocase = Q;
    for (let Z = this.cwd; Z; Z = Z.parent) {
      Z.nocase = this.nocase;
    }
  }