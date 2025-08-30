writeToStderr(A) {
    if (this.isUnmounted) {
      return;
    }
    if (this.options.debug) {
      this.options.stderr.write(A);
      this.options.stdout.write(this.fullStaticOutput + this.lastOutput);
      return;
    }
    if (Eu) {
      this.options.stderr.write(A);
      return;
    }
    this.log.clear();
    this.options.stderr.write(A);
    this.log(this.lastOutput);
  }