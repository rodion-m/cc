class ZlB extends BP0 {
    constructor(A) {
      super(1, "commander.invalidArgument", A);
      Error.captureStackTrace(this, this.constructor);
      this.name = this.constructor.name;
    }
  }