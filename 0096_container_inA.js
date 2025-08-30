class inA extends OQ0 {
    #A = null;
    #B = null;
    constructor(A, B) {
      super();
      this.#A = A;
      this.#B = B;
    }
    dispatch(...A) {
      this.#B(...A);
    }
    close(...A) {
      return this.#A.close(...A);
    }
    destroy(...A) {
      return this.#A.destroy(...A);
    }
  }