U7B => {
  Object.defineProperty(U7B, "__esModule", {
    value: true
  });
  U7B.loggingErrorHandler = undefined;
  var Rm6 = F9();
  function Tm6() {
    return A => {
      Rm6.diag.error(Pm6(A));
    };
  }
  U7B.loggingErrorHandler = Tm6;
  function Pm6(A) {
    if (typeof A === "string") {
      return A;
    } else {
      return JSON.stringify(Sm6(A));
    }
  }
  function Sm6(A) {
    let B = {};
    let Q = A;
    while (Q !== null) {
      Object.getOwnPropertyNames(Q).forEach(Z => {
        if (B[Z]) {
          return;
        }
        let G = Q[Z];
        if (G) {
          B[Z] = String(G);
        }
      });
      Q = Object.getPrototypeOf(Q);
    }
    return B;
  }
}