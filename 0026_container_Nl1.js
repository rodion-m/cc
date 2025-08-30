class Nl1 {
    constructor(A) {
      this._value = A;
    }
    get weight() {
      return 1;
    }
    add(A) {
      this._value += A;
    }
    toString() {
      return `${this._value}`;
    }
  }