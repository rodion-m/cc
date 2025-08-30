class q8A {
  store = new Map();
  add(A, B, Q) {
    let Z = (B ? 2 : 0) | (Q ? 1 : 0);
    let G = this.store.get(A);
    this.store.set(A, G === undefined ? Z : Z & G);
  }
  entries() {
    return [...this.store.entries()].map(([A, B]) => [A, !!(B & 2), !!(B & 1)]);
  }
}