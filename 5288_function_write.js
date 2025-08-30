write(A, B, Q, Z) {
    let {
      transformers: G
    } = Z;
    if (!Q) {
      return;
    }
    this.operations.push({
      type: "write",
      x: A,
      y: B,
      text: Q,
      transformers: G
    });
  }