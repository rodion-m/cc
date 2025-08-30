yu0 => {
  Object.defineProperty(yu0, "__esModule", {
    value: true
  });
  async function uIQ(A) {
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
        Q = await Y(Q);
      } else if (G === "call" || G === "optionalCall") {
        Q = await Y((...I) => Q.call(B, ...I));
        B = undefined;
      }
    }
    return Q;
  }
  yu0._asyncOptionalChain = uIQ;
}