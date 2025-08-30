class ss1 {
  store;
  constructor(A = new Map()) {
    this.store = A;
  }
  copy() {
    return new ss1(new Map(this.store));
  }
  hasWalked(A, B) {
    return this.store.get(A.fullpath())?.has(B.globString());
  }
  storeWalked(A, B) {
    let Q = A.fullpath();
    let Z = this.store.get(Q);
    if (Z) {
      Z.add(B.globString());
    } else {
      this.store.set(Q, new Set([B.globString()]));
    }
  }
}