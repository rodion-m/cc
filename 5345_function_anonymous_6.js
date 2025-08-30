() => {
    if (!this.isRawModeSupported()) {
      return;
    }
    let A = this.rawModeEnabledCount;
    while (this.rawModeEnabledCount > 0) {
      this.handleSetRawMode(false);
    }
    k_.show(this.props.stdout);
    this.internal_eventEmitter.emit("suspend");
    let B = () => {
      for (let Q = 0; Q < A; Q++) {
        if (this.isRawModeSupported()) {
          this.handleSetRawMode(true);
        }
      }
      k_.hide(this.props.stdout);
      this.internal_eventEmitter.emit("resume");
      process.removeListener("SIGCONT", B);
    };
    process.on("SIGCONT", B);
    process.kill(process.pid, "SIGSTOP");
  }