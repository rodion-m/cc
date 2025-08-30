constructor(A = process.cwd(), B = {}) {
    let {
      nocase: Q = true
    } = B;
    super(A, {
      ...B,
      nocase: Q
    });
  }