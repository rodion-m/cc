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