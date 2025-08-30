class $h0 extends Error {
    constructor(A, B = "warn") {
      super(A);
      this.message = A;
      this.name = new.target.prototype.constructor.name;
      Object.setPrototypeOf(this, new.target.prototype);
      this.logLevel = B;
    }
  }