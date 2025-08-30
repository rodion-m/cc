class MK0 extends Error {
    constructor(A, B) {
      super(`The executable failed with exit code: ${B} and error message: ${A}.`);
      this.code = B;
      Object.setPrototypeOf(this, new.target.prototype);
    }
  }