hasWalked(A, B) {
    return this.store.get(A.fullpath())?.has(B.globString());
  }