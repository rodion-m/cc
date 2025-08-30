class cs1 {
  src;
  dest;
  opts;
  ondrain;
  constructor(A, B, Q) {
    this.src = A;
    this.dest = B;
    this.opts = Q;
    this.ondrain = () => A[Wi]();
    this.dest.on("drain", this.ondrain);
  }
  unpipe() {
    this.dest.removeListener("drain", this.ondrain);
  }
  proxyErrors(A) {}
  end() {
    this.unpipe();
    if (this.opts.end) {
      this.dest.end();
    }
  }
}