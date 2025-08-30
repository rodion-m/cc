class r81 extends S_ {
    constructor(A, B = {}) {
      super(A);
      this[vR2] = B.error === undefined ? null : B.error;
      this[bR2] = B.message === undefined ? "" : B.message;
    }
    get error() {
      return this[vR2];
    }
    get message() {
      return this[bR2];
    }
  }