constructor(A, B, Q, Z = false) {
    this.text = A;
    this.startOffset = B;
    this.isPrecededByNewline = Q;
    this.endsWithNewline = Z;
  }