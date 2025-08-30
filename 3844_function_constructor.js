constructor(A, B, Q) {
    super(A, B, Q);
    this.proxyErrors = Z => B.emit("error", Z);
    A.on("error", this.proxyErrors);
  }