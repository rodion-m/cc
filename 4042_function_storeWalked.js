storeWalked(A, B) {
    let Q = A.fullpath();
    let Z = this.store.get(Q);
    if (Z) {
      Z.add(B.globString());
    } else {
      this.store.set(Q, new Set([B.globString()]));
    }
  }