class ko extends S_ {
    constructor(A, B = {}) {
      super(A);
      this[_R2] = B.code === undefined ? 0 : B.code;
      this[fR2] = B.reason === undefined ? "" : B.reason;
      this[gR2] = B.wasClean === undefined ? false : B.wasClean;
    }
    get code() {
      return this[_R2];
    }
    get reason() {
      return this[fR2];
    }
    get wasClean() {
      return this[gR2];
    }
  }