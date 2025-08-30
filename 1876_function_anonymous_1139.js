(xN8, nq1) => {
  var {
    defineProperty: oB2,
    getOwnPropertyDescriptor: vV4,
    getOwnPropertyNames: bV4
  } = Object;
  var fV4 = Object.prototype.hasOwnProperty;
  var C60 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of bV4(B)) {
        if (!fV4.call(A, G) && G !== Q) {
          oB2(A, G, {
            get: () => B[G],
            enumerable: !(Z = vV4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var tB2 = (A, B, Q) => {
    C60(A, B, "default");
    return Q && C60(Q, B, "default");
  };
  var hV4 = A => C60(oB2({}, "__esModule", {
    value: true
  }), A);
  var U60 = {};
  nq1.exports = hV4(U60);
  tB2(U60, nB2(), nq1.exports);
  tB2(U60, rB2(), nq1.exports);
}