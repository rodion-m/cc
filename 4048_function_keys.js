keys() {
    return [...this.store.keys()].filter(A => A.canReaddir());
  }