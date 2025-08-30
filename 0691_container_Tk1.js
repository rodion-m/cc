class Tk1 extends Error {
  constructor(A, B) {
    super(`Streamable HTTP error: ${B}`);
    this.code = A;
  }
}