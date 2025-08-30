(N$8, XoA) => {
  var K34 = l41();
  var H34 = ww1();
  class JoA extends K34 {
    #A = null;
    #B = null;
    constructor(A, B = {}) {
      super(B);
      this.#A = A;
      this.#B = B;
    }
    dispatch(A, B) {
      let Q = new H34({
        ...A,
        retryOptions: this.#B
      }, {
        dispatch: this.#A.dispatch.bind(this.#A),
        handler: B
      });
      return this.#A.dispatch(A, Q);
    }
    close() {
      return this.#A.close();
    }
    destroy() {
      return this.#A.destroy();
    }
  }
  XoA.exports = JoA;
}