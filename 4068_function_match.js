async match(A, B, Q) {
    let Z = await this.matchCheck(A, Q);
    if (Z) {
      this.matchFinish(Z, B);
    }
  }