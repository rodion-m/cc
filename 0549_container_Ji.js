class Ji {
  #A;
  #B;
  #Q;
  length;
  #Z;
  #G;
  #J;
  #Y;
  #F;
  #X;
  #V = true;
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
  pattern() {
    return this.#A[this.#Q];
  }
  isString() {
    return typeof this.#A[this.#Q] === "string";
  }
  isGlobstar() {
    return this.#A[this.#Q] === OJ;
  }
  isRegExp() {
    return this.#A[this.#Q] instanceof RegExp;
  }
  globString() {
    return this.#J = this.#J || (this.#Q === 0 ? this.isAbsolute() ? this.#B[0] + this.#B.slice(1).join("/") : this.#B.join("/") : this.#B.slice(this.#Q).join("/"));
  }
  hasMore() {
    return this.length > this.#Q + 1;
  }
  rest() {
    if (this.#G !== undefined) {
      return this.#G;
    }
    if (!this.hasMore()) {
      return this.#G = null;
    }
    this.#G = new Ji(this.#A, this.#B, this.#Q + 1, this.#Z);
    this.#G.#X = this.#X;
    this.#G.#F = this.#F;
    this.#G.#Y = this.#Y;
    return this.#G;
  }
  isUNC() {
    let A = this.#A;
    if (this.#F !== undefined) {
      return this.#F;
    } else {
      return this.#F = this.#Z === "win32" && this.#Q === 0 && A[0] === "" && A[1] === "" && typeof A[2] === "string" && !!A[2] && typeof A[3] === "string" && !!A[3];
    }
  }
  isDrive() {
    let A = this.#A;
    if (this.#Y !== undefined) {
      return this.#Y;
    } else {
      return this.#Y = this.#Z === "win32" && this.#Q === 0 && this.length > 1 && typeof A[0] === "string" && /^[a-z]:$/i.test(A[0]);
    }
  }
  isAbsolute() {
    let A = this.#A;
    if (this.#X !== undefined) {
      return this.#X;
    } else {
      return this.#X = A[0] === "" && A.length > 1 || this.isDrive() || this.isUNC();
    }
  }
  root() {
    let A = this.#A[0];
    if (typeof A === "string" && this.isAbsolute() && this.#Q === 0) {
      return A;
    } else {
      return "";
    }
  }
  checkFollowGlobstar() {
    return this.#Q !== 0 && !!this.isGlobstar() && !!this.#V;
  }
  markFollowGlobstar() {
    if (this.#Q === 0 || !this.isGlobstar() || !this.#V) {
      return false;
    }
    this.#V = false;
    return true;
  }
}