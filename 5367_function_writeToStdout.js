writeToStdout(A) {
    if (this.isUnmounted) {
      return;
    }
    if (this.options.debug) {
      this.options.stdout.write(A + this.fullStaticOutput + this.lastOutput);
      return;
    }
    if (Eu) {
      this.options.stdout.write(A);
      return;
    }
    this.log.clear();
    this.options.stdout.write(A);
    this.log(this.lastOutput);
  }