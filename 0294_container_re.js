class re {
    low;
    high;
    static combine(A, B) {
      return new re(Math.min(A.low, B.low), Math.max(A.high, B.high));
    }
    constructor(A, B) {
      this.low = A;
      this.high = B;
    }
  }