end() {
    this.unpipe();
    if (this.opts.end) {
      this.dest.end();
    }
  }