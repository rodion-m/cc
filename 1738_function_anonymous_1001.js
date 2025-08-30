(tU8, U$1) => {
  var {
    defineProperty: edA,
    getOwnPropertyDescriptor: w14,
    getOwnPropertyNames: q14
  } = Object;
  var N14 = Object.prototype.hasOwnProperty;
  var WB0 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of q14(B)) {
        if (!N14.call(A, G) && G !== Q) {
          edA(A, G, {
            get: () => B[G],
            enumerable: !(Z = w14(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var AcA = (A, B, Q) => {
    WB0(A, B, "default");
    return Q && WB0(Q, B, "default");
  };
  var L14 = A => WB0(edA({}, "__esModule", {
    value: true
  }), A);
  var JB0 = {};
  U$1.exports = L14(JB0);
  AcA(JB0, sdA(), U$1.exports);
  AcA(JB0, tdA(), U$1.exports);
}