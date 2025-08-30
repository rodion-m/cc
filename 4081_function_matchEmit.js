matchEmit(A) {
    this.results.write(A);
    if (!this.results.flowing) {
      this.pause();
    }
  }