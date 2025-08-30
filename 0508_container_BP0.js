class BP0 extends Error {
    constructor(A, B, Q) {
      super(Q);
      Error.captureStackTrace(this, this.constructor);
      this.name = this.constructor.name;
      this.code = B;
      this.exitCode = A;
      this.nestedError = undefined;
    }
  }