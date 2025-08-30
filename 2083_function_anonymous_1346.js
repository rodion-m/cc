(Hy8, CL2) => {
  var DL2 = IF();
  var ua4 = (A, B, Q, Z, G) => {
    if (typeof Q === "string") {
      G = Z;
      Z = Q;
      Q = undefined;
    }
    try {
      return new DL2(A instanceof DL2 ? A.version : A, Q).inc(B, Z, G).version;
    } catch (Y) {
      return null;
    }
  };
  CL2.exports = ua4;
}