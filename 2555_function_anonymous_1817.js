wFB => {
  Object.defineProperty(wFB, "__esModule", {
    value: true
  });
  wFB.callWithTimeout = wFB.TimeoutError = undefined;
  class Bx1 extends Error {
    constructor(A) {
      super(A);
      Object.setPrototypeOf(this, Bx1.prototype);
    }
  }
  wFB.TimeoutError = Bx1;
  function xe6(A, B) {
    let Q;
    let Z = new Promise(function G(Y, I) {
      Q = setTimeout(function W() {
        I(new Bx1("Operation timed out."));
      }, B);
    });
    return Promise.race([A, Z]).then(G => {
      clearTimeout(Q);
      return G;
    }, G => {
      clearTimeout(Q);
      throw G;
    });
  }
  wFB.callWithTimeout = xe6;
}