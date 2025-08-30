(rP8, hM1) => {
  var {
    defineProperty: Eq2,
    getOwnPropertyDescriptor: ki4,
    getOwnPropertyNames: _i4
  } = Object;
  var xi4 = Object.prototype.hasOwnProperty;
  var XY0 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of _i4(B)) {
        if (!xi4.call(A, G) && G !== Q) {
          Eq2(A, G, {
            get: () => B[G],
            enumerable: !(Z = ki4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var $q2 = (A, B, Q) => {
    XY0(A, B, "default");
    return Q && XY0(Q, B, "default");
  };
  var vi4 = A => XY0(Eq2({}, "__esModule", {
    value: true
  }), A);
  var FY0 = {};
  hM1.exports = vi4(FY0);
  $q2(FY0, Uq2(), hM1.exports);
  $q2(FY0, JY0(), hM1.exports);
}