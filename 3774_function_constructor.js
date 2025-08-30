constructor(A, B) {
    if (!Yi.#A) {
      throw new TypeError("instantiate Stack using Stack.create(n)");
    }
    this.heap = new B(A);
    this.length = 0;
  }