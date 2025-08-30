class dH1 extends rs1 {
  results;
  constructor(A, B, Q) {
    super(A, B, Q);
    this.results = new rf({
      signal: this.signal,
      objectMode: true
    });
    this.results.on("drain", () => this.resume());
    this.results.on("resume", () => this.resume());
  }
  matchEmit(A) {
    this.results.write(A);
    if (!this.results.flowing) {
      this.pause();
    }
  }
  stream() {
    let A = this.path;
    if (A.isUnknown()) {
      A.lstat().then(() => {
        this.walkCB(A, this.patterns, () => this.results.end());
      });
    } else {
      this.walkCB(A, this.patterns, () => this.results.end());
    }
    return this.results;
  }
  streamSync() {
    if (this.path.isUnknown()) {
      this.path.lstatSync();
    }
    this.walkCBSync(this.path, this.patterns, () => this.results.end());
    return this.results;
  }
}