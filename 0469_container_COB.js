class COB {
    constructor(A, B = 0) {
      this.children = A;
      this.nextIndex = B;
    }
    pick(A) {
      let B = this.children[this.nextIndex].picker;
      this.nextIndex = (this.nextIndex + 1) % this.children.length;
      return B.pick(A);
    }
    peekNextEndpoint() {
      return this.children[this.nextIndex].endpoint;
    }
  }