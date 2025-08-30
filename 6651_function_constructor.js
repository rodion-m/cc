constructor(A, B) {
    super(`Streamable HTTP error: ${B}`);
    this.code = A;
  }