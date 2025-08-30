(oM8, tN1) => {
  var {
    defineProperty: hY2,
    getOwnPropertyDescriptor: KO4,
    getOwnPropertyNames: HO4
  } = Object;
  var zO4 = Object.prototype.hasOwnProperty;
  var D70 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of HO4(B)) {
        if (!zO4.call(A, G) && G !== Q) {
          hY2(A, G, {
            get: () => B[G],
            enumerable: !(Z = KO4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var gY2 = (A, B, Q) => {
    D70(A, B, "default");
    return Q && D70(Q, B, "default");
  };
  var DO4 = A => D70(hY2({}, "__esModule", {
    value: true
  }), A);
  var C70 = {};
  tN1.exports = DO4(C70);
  gY2(C70, xY2(), tN1.exports);
  gY2(C70, fY2(), tN1.exports);
}