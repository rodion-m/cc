pop() {
    try {
      while (this.#Y) {
        let A = this.#W[this.#z];
        this.#f(true);
        if (this.#K(A)) {
          if (A.__staleWhileFetching) {
            return A.__staleWhileFetching;
          }
        } else if (A !== undefined) {
          return A;
        }
      }
    } finally {
      if (this.#D && this.#C) {
        let A = this.#C;
        let B;
        while (B = A?.shift()) {
          this.#Z?.(...B);
        }
      }
    }
  }