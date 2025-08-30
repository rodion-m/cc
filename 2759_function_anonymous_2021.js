JLB => {
  Object.defineProperty(JLB, "__esModule", {
    value: true
  });
  JLB.FilterStackFactory = JLB.FilterStack = undefined;
  class Cq0 {
    constructor(A) {
      this.filters = A;
    }
    sendMetadata(A) {
      let B = A;
      for (let Q = 0; Q < this.filters.length; Q++) {
        B = this.filters[Q].sendMetadata(B);
      }
      return B;
    }
    receiveMetadata(A) {
      let B = A;
      for (let Q = this.filters.length - 1; Q >= 0; Q--) {
        B = this.filters[Q].receiveMetadata(B);
      }
      return B;
    }
    sendMessage(A) {
      let B = A;
      for (let Q = 0; Q < this.filters.length; Q++) {
        B = this.filters[Q].sendMessage(B);
      }
      return B;
    }
    receiveMessage(A) {
      let B = A;
      for (let Q = this.filters.length - 1; Q >= 0; Q--) {
        B = this.filters[Q].receiveMessage(B);
      }
      return B;
    }
    receiveTrailers(A) {
      let B = A;
      for (let Q = this.filters.length - 1; Q >= 0; Q--) {
        B = this.filters[Q].receiveTrailers(B);
      }
      return B;
    }
    push(A) {
      this.filters.unshift(...A);
    }
    getFilters() {
      return this.filters;
    }
  }
  JLB.FilterStack = Cq0;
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
  JLB.FilterStackFactory = Uq0;
}