error(A) {
    this.hasError = A;
    if (this.readReject) {
      let B = this.readReject;
      this.readResolve = undefined;
      this.readReject = undefined;
      B(A);
    }
  }