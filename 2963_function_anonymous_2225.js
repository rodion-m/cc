RT5 => {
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
  class ZlB extends BP0 {
    constructor(A) {
      super(1, "commander.invalidArgument", A);
      Error.captureStackTrace(this, this.constructor);
      this.name = this.constructor.name;
    }
  }
  RT5.CommanderError = BP0;
  RT5.InvalidArgumentError = ZlB;
}