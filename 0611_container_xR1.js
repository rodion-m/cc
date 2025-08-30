class xR1 {
  text;
  startOffset;
  isPrecededByNewline;
  endsWithNewline;
  constructor(A, B, Q, Z = false) {
    this.text = A;
    this.startOffset = B;
    this.isPrecededByNewline = Q;
    this.endsWithNewline = Z;
  }
  equals(A) {
    return this.text === A.text && this.startOffset === A.startOffset;
  }
  get length() {
    return this.text.length + (this.endsWithNewline ? 1 : 0);
  }
}