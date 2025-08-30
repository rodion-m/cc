class z90 {
    constructor(A) {
      this[ssA] = A;
      this[G61] = false;
    }
    async *[Symbol.asyncIterator]() {
      D90(!this[G61], "disturbed");
      this[G61] = true;
      yield* this[ssA];
    }
  }