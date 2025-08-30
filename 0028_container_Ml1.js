class Ml1 {
    constructor(A) {
      this._value = [A];
    }
    get weight() {
      return this._value.length;
    }
    add(A) {
      this._value.push(A);
    }
    toString() {
      return this._value.join(":");
    }
  }