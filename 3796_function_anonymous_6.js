(A, B, Q, Z) => {
    if (Q || Z) {
      throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
    }
    return 0;
  }