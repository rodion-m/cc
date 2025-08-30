class Uq0 {
    constructor(A) {
      this.factories = A;
    }
    push(A) {
      this.factories.unshift(...A);
    }
    clone() {
      return new Uq0([...this.factories]);
    }
    createFilter() {
      return new Cq0(this.factories.map(A => A.createFilter()));
    }
  }