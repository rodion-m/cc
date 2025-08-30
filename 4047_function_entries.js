entries() {
    return this.keys().map(A => [A, this.store.get(A)]);
  }