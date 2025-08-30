class Ll1 {
    constructor(A) {
      this._last = A;
      this._min = A;
      this._max = A;
      this._sum = A;
      this._count = 1;
    }
    get weight() {
      return 5;
    }
    add(A) {
      this._last = A;
      if (A < this._min) {
        this._min = A;
      }
      if (A > this._max) {
        this._max = A;
      }
      this._sum += A;
      this._count++;
    }
    toString() {
      return `${this._last}:${this._min}:${this._max}:${this._sum}:${this._count}`;
    }
  }