constructor({
    message: A,
    cause: B
  }) {
    super(undefined, undefined, A || "Connection error.", undefined);
    if (B) {
      this.cause = B;
    }
  }