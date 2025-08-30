(KF8, jD1) => {
  var {
    defineProperty: _HA,
    getOwnPropertyDescriptor: xX9,
    getOwnPropertyNames: vX9
  } = Object;
  var bX9 = Object.prototype.hasOwnProperty;
  var co1 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of vX9(B)) {
        if (!bX9.call(A, G) && G !== Q) {
          _HA(A, G, {
            get: () => B[G],
            enumerable: !(Z = xX9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var xHA = (A, B, Q) => {
    co1(A, B, "default");
    return Q && co1(Q, B, "default");
  };
  var fX9 = A => co1(_HA({}, "__esModule", {
    value: true
  }), A);
  var lo1 = {};
  jD1.exports = fX9(lo1);
  xHA(lo1, OHA(), jD1.exports);
  xHA(lo1, kHA(), jD1.exports);
}