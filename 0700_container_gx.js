class gx extends Error {
  originalError;
  retryContext;
  constructor(A, B) {
    let Q = A instanceof Error ? A.message : String(A);
    super(Q);
    this.originalError = A;
    this.retryContext = B;
    this.name = "RetryError";
    if (A instanceof Error && A.stack) {
      this.stack = A.stack;
    }
  }
}