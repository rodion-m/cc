(_y8, rL2) => {
  class sL2 {
    constructor() {
      this.max = 1000;
      this.map = new Map();
    }
    get(A) {
      let B = this.map.get(A);
      if (B === undefined) {
        return;
      } else {
        this.map.delete(A);
        this.map.set(A, B);
        return B;
      }
    }
    delete(A) {
      return this.map.delete(A);
    }
    set(A, B) {
      if (!this.delete(A) && B !== undefined) {
        if (this.map.size >= this.max) {
          let Z = this.map.keys().next().value;
          this.delete(Z);
        }
        this.map.set(A, B);
      }
      return this;
    }
  }
  rL2.exports = sL2;
}