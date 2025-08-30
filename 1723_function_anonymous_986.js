(LU8, tE1) => {
  var {
    defineProperty: MuA,
    getOwnPropertyDescriptor: Jo9,
    getOwnPropertyNames: Xo9
  } = Object;
  var Fo9 = Object.prototype.hasOwnProperty;
  var b20 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Xo9(B)) {
        if (!Fo9.call(A, G) && G !== Q) {
          MuA(A, G, {
            get: () => B[G],
            enumerable: !(Z = Jo9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var OuA = (A, B, Q) => {
    b20(A, B, "default");
    return Q && b20(Q, B, "default");
  };
  var Vo9 = A => b20(MuA({}, "__esModule", {
    value: true
  }), A);
  var f20 = {};
  tE1.exports = Vo9(f20);
  OuA(f20, wuA(), tE1.exports);
  OuA(f20, LuA(), tE1.exports);
}