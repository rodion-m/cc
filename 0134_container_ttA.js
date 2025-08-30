class ttA extends GG4 {
    #A = 1048576;
    #B = null;
    #Q = false;
    #Z = false;
    #G = 0;
    #J = null;
    #Y = null;
    constructor({
      maxSize: A
    }, B) {
      super(B);
      if (A != null && (!Number.isFinite(A) || A < 1)) {
        throw new QG4("maxSize must be a number greater than 0");
      }
      this.#A = A ?? this.#A;
      this.#Y = B;
    }
    onConnect(A) {
      this.#B = A;
      this.#Y.onConnect(this.#F.bind(this));
    }
    #F(A) {
      this.#Z = true;
      this.#J = A;
    }
    onHeaders(A, B, Q, Z) {
      let Y = BG4.parseHeaders(B)["content-length"];
      if (Y != null && Y > this.#A) {
        throw new ZG4(`Response size (${Y}) larger than maxSize (${this.#A})`);
      }
      if (this.#Z) {
        return true;
      }
      return this.#Y.onHeaders(A, B, Q, Z);
    }
    onError(A) {
      if (this.#Q) {
        return;
      }
      A = this.#J ?? A;
      this.#Y.onError(A);
    }
    onData(A) {
      this.#G = this.#G + A.length;
      if (this.#G >= this.#A) {
        this.#Q = true;
        if (this.#Z) {
          this.#Y.onError(this.#J);
        } else {
          this.#Y.onComplete([]);
        }
      }
      return true;
    }
    onComplete(A) {
      if (this.#Q) {
        return;
      }
      if (this.#Z) {
        this.#Y.onError(this.reason);
        return;
      }
      this.#Y.onComplete(A);
    }
  }