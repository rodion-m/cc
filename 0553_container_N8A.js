class N8A {
  store = new Map();
  add(A, B) {
    if (!A.canReaddir()) {
      return;
    }
    let Q = this.store.get(A);
    if (Q) {
      if (!Q.find(Z => Z.globString() === B.globString())) {
        Q.push(B);
      }
    } else {
      this.store.set(A, [B]);
    }
  }
  get(A) {
    let B = this.store.get(A);
    if (!B) {
      throw new Error("attempting to walk unknown path");
    }
    return B;
  }
  entries() {
    return this.keys().map(A => [A, this.store.get(A)]);
  }
  keys() {
    return [...this.store.keys()].filter(A => A.canReaddir());
  }
}