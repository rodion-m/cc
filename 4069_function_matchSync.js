matchSync(A, B, Q) {
    let Z = this.matchCheckSync(A, Q);
    if (Z) {
      this.matchFinish(Z, B);
    }
  }