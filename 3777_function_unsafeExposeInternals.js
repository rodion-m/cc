static unsafeExposeInternals(A) {
    return {
      starts: A.#O,
      ttls: A.#w,
      sizes: A.#M,
      keyMap: A.#X,
      keyList: A.#V,
      valList: A.#W,
      next: A.#U,
      prev: A.#E,
      get head() {
        return A.#z;
      },
      get tail() {
        return A.#H;
      },
      free: A.#L,
      isBackgroundFetch: B => A.#K(B),
      backgroundFetch: (B, Q, Z, G) => A.#h(B, Q, Z, G),
      moveToTail: B => A.#u(B),
      indexes: B => A.#T(B),
      rindexes: B => A.#P(B),
      isStale: B => A.#$(B)
    };
  }