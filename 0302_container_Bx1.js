class Bx1 extends Error {
    constructor(A) {
      super(A);
      Object.setPrototypeOf(this, Bx1.prototype);
    }
  }