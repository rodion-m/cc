constructor(A, B = 0, Q = 0) {
    this.measuredText = A;
    this.selection = Q;
    this.offset = Math.max(0, Math.min(this.text.length, B));
  }