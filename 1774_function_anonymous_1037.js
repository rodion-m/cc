(lE8, nnA) => {
  var j94 = X1("node:events");
  class OQ0 extends j94 {
    dispatch() {
      throw new Error("not implemented");
    }
    close() {
      throw new Error("not implemented");
    }
    destroy() {
      throw new Error("not implemented");
    }
    compose(...A) {
      let B = Array.isArray(A[0]) ? A[0] : A;
      let Q = this.dispatch.bind(this);
      for (let Z of B) {
        if (Z == null) {
          continue;
        }
        if (typeof Z !== "function") {
          throw new TypeError(`invalid interceptor, expected function received ${typeof Z}`);
        }
        Q = Z(Q);
        if (Q == null || typeof Q !== "function" || Q.length !== 2) {
          throw new TypeError("invalid interceptor");
        }
      }
      return new inA(this, Q);
    }
  }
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
  nnA.exports = OQ0;
}