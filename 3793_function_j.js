#j() {
    let A = new HQ1(this.#A);
    this.#F = 0;
    this.#M = A;
    this.#_ = B => {
      this.#F -= A[B];
      A[B] = 0;
    };
    this.#v = (B, Q, Z, G) => {
      if (this.#K(Q)) {
        return 0;
      }
      if (!qy(Z)) {
        if (G) {
          if (typeof G !== "function") {
            throw new TypeError("sizeCalculation must be a function");
          }
          Z = G(Q, B);
          if (!qy(Z)) {
            throw new TypeError("sizeCalculation return invalid (expect positive integer)");
          }
        } else {
          throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
        }
      }
      return Z;
    };
    this.#x = (B, Q, Z) => {
      A[B] = Q;
      if (this.#B) {
        let G = this.#B - A[B];
        while (this.#F > G) {
          this.#f(true);
        }
      }
      this.#F += A[B];
      if (Z) {
        Z.entrySize = Q;
        Z.totalCalculatedSize = this.#F;
      }
    };
  }