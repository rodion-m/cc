constructor(A, B = KC, Q, Z, G, Y, I) {
    this.name = A;
    this.#w = G ? bH1(A) : qQ1(A);
    this.#I = B & dQ9;
    this.nocase = G;
    this.roots = Z;
    this.root = Q || this;
    this.#k = Y;
    this.#N = I.fullpath;
    this.#S = I.relative;
    this.#R = I.relativePosix;
    this.parent = I.parent;
    if (this.parent) {
      this.#A = this.parent.#A;
    } else {
      this.#A = V8A(I.fs);
    }
  }