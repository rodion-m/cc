getRemainingTTL(A) {
    if (this.#X.has(A)) {
      return Infinity;
    } else {
      return 0;
    }
  }