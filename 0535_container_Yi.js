class Yi {
  heap;
  length;
  static #A = false;
  static create(A) {
    let B = A8A(A);
    if (!B) {
      return [];
    }
    Yi.#A = true;
    let Q = new Yi(A, B);
    Yi.#A = false;
    return Q;
  }
  constructor(A, B) {
    if (!Yi.#A) {
      throw new TypeError("instantiate Stack using Stack.create(n)");
    }
    this.heap = new B(A);
    this.length = 0;
  }
  push(A) {
    this.heap[this.length++] = A;
  }
  pop() {
    return this.heap[--this.length];
  }
}