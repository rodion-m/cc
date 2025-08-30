class YR1 extends S_ {
    constructor(A, B = {}) {
      super(A);
      this[xR2] = B.data === undefined ? null : B.data;
    }
    get data() {
      return this[xR2];
    }
  }