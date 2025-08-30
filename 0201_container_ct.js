class ct extends Error {
    constructor(A, B) {
      super(A);
      this.code = B;
    }
  }