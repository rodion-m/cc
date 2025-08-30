class SP extends Error {
    constructor(A) {
      super(A);
      Object.setPrototypeOf(this, new.target.prototype);
    }
  }