entries() {
    return [...this.store.entries()].map(([A, B]) => [A, !!(B & 2), !!(B & 1)]);
  }