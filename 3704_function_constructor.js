constructor(A, B, Q = {}) {
    this.type = A;
    if (A) {
      this.#B = true;
    }
    this.#G = B;
    this.#A = this.#G ? this.#G.#A : this;
    this.#X = this.#A === this ? Q : this.#A.#X;
    this.#Y = this.#A === this ? [] : this.#A.#Y;
    if (A === "!" && !this.#A.#F) {
      this.#Y.push(this);
    }
    this.#J = this.#G ? this.#G.#Z.length : 0;
  }