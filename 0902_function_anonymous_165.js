xu0 => {
  Object.defineProperty(xu0, "__esModule", {
    value: true
  });
  function pIQ(A) {
    let B = undefined;
    let Q = A[0];
    let Z = 1;
    while (Z < A.length) {
      let G = A[Z];
      let Y = A[Z + 1];
      Z += 2;
      if ((G === "optionalAccess" || G === "optionalCall") && Q == null) {
        return;
      }
      if (G === "access" || G === "optionalAccess") {
        B = Q;
        Q = Y(Q);
      } else if (G === "call" || G === "optionalCall") {
        Q = Y((...I) => Q.call(B, ...I));
        B = undefined;
      }
    }
    return Q;
  }
  xu0._optionalChain = pIQ;
}