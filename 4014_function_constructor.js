constructor(A = process.cwd(), B = {}) {
    let {
      nocase: Q = false
    } = B;
    super(A, TQ9, "/", {
      ...B,
      nocase: Q
    });
    this.nocase = Q;
  }