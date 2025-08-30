constructor(A, B, Q, Z) {
    if (!cQ9(A)) {
      throw new TypeError("empty pattern list");
    }
    if (!lQ9(B)) {
      throw new TypeError("empty glob list");
    }
    if (B.length !== A.length) {
      throw new TypeError("mismatched pattern list and glob list lengths");
    }
    this.length = A.length;
    if (Q < 0 || Q >= this.length) {
      throw new TypeError("index out of range");
    }
    this.#A = A;
    this.#B = B;
    this.#Q = Q;
    this.#Z = Z;
    if (this.#Q === 0) {
      if (this.isUNC()) {
        let [G, Y, I, W, ...J] = this.#A;
        let [X, F, V, K, ...H] = this.#B;
        if (J[0] === "") {
          J.shift();
          H.shift();
        }
        let z = [G, Y, I, W, ""].join("/");
        let D = [X, F, V, K, ""].join("/");
        this.#A = [z, ...J];
        this.#B = [D, ...H];
        this.length = this.#A.length;
      } else if (this.isDrive() || this.isAbsolute()) {
        let [G, ...Y] = this.#A;
        let [I, ...W] = this.#B;
        if (Y[0] === "") {
          Y.shift();
          W.shift();
        }
        let J = G + "/";
        let X = I + "/";
        this.#A = [J, ...Y];
        this.#B = [X, ...W];
        this.length = this.#A.length;
      }
    }
  }