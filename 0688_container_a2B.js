class a2B extends Error {
  constructor(A, B, Q) {
    super(`SSE error: ${B}`);
    this.code = A;
    this.event = Q;
  }
}