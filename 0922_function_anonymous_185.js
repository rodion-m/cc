Rm0 => {
  Object.defineProperty(Rm0, "__esModule", {
    value: true
  });
  var CHQ = EA();
  function UHQ(A, B, Q = () => {}) {
    let Z;
    try {
      Z = A();
    } catch (G) {
      B(G);
      Q();
      throw G;
    }
    return EHQ(Z, B, Q);
  }
  function EHQ(A, B, Q) {
    if (CHQ.isThenable(A)) {
      return A.then(Z => {
        Q();
        return Z;
      }, Z => {
        B(Z);
        Q();
        throw Z;
      });
    }
    Q();
    return A;
  }
  Rm0.handleCallbackErrors = UHQ;
}