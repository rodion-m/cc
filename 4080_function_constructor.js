constructor(A, B, Q) {
    super(A, B, Q);
    this.results = new rf({
      signal: this.signal,
      objectMode: true
    });
    this.results.on("drain", () => this.resume());
    this.results.on("resume", () => this.resume());
  }