(H$8, VrA) => {
  class $90 {
    constructor() {
      this.bottom = 0;
      this.top = 0;
      this.list = new Array(2048);
      this.next = null;
    }
    isEmpty() {
      return this.top === this.bottom;
    }
    isFull() {
      return (this.top + 1 & 2047) === this.bottom;
    }
    push(A) {
      this.list[this.top] = A;
      this.top = this.top + 1 & 2047;
    }
    shift() {
      let A = this.list[this.bottom];
      if (A === undefined) {
        return null;
      }
      this.list[this.bottom] = undefined;
      this.bottom = this.bottom + 1 & 2047;
      return A;
    }
  }
  VrA.exports = class A {
    constructor() {
      this.head = this.tail = new $90();
    }
    isEmpty() {
      return this.head.isEmpty();
    }
    push(B) {
      if (this.head.isFull()) {
        this.head = this.head.next = new $90();
      }
      this.head.push(B);
    }
    shift() {
      let B = this.tail;
      let Q = B.shift();
      if (B.isEmpty() && B.next !== null) {
        this.tail = B.next;
      }
      return Q;
    }
  };
}