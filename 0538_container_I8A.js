class I8A extends cs1 {
  unpipe() {
    this.src.removeListener("error", this.proxyErrors);
    super.unpipe();
  }
  constructor(A, B, Q) {
    super(A, B, Q);
    this.proxyErrors = Z => B.emit("error", Z);
    A.on("error", this.proxyErrors);
  }
}