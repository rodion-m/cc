class Ol1 {
    constructor(A) {
      this.first = A;
      this._value = new Set([A]);
    }
    get weight() {
      return this._value.size;
    }
    add(A) {
      this._value.add(A);
    }
    toString() {
      return Array.from(this._value).map(A => typeof A === "string" ? KCQ.simpleHash(A) : A).join(":");
    }
  }