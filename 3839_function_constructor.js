constructor(A, B, Q) {
    this.src = A;
    this.dest = B;
    this.opts = Q;
    this.ondrain = () => A[Wi]();
    this.dest.on("drain", this.ondrain);
  }