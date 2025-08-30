class HD0 extends Error {
  constructor(A, B) {
    super(A);
    this.name = "ParseError";
    this.type = B.type;
    this.field = B.field;
    this.value = B.value;
    this.line = B.line;
  }
}