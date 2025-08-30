(xz8, kU1) => {
  var {
    defineProperty: hSA,
    getOwnPropertyDescriptor: kx9,
    getOwnPropertyNames: _x9
  } = Object;
  var xx9 = Object.prototype.hasOwnProperty;
  var P00 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of _x9(B)) {
        if (!xx9.call(A, G) && G !== Q) {
          hSA(A, G, {
            get: () => B[G],
            enumerable: !(Z = kx9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var gSA = (A, B, Q) => {
    P00(A, B, "default");
    return Q && P00(Q, B, "default");
  };
  var vx9 = A => P00(hSA({}, "__esModule", {
    value: true
  }), A);
  var S00 = {};
  kU1.exports = vx9(S00);
  gSA(S00, fSA(), kU1.exports);
  gSA(S00, T00(), kU1.exports);
}