done() {
    this.isDone = true;
    if (this.readResolve) {
      let A = this.readResolve;
      this.readResolve = undefined;
      this.readReject = undefined;
      A({
        done: true,
        value: undefined
      });
    }
  }