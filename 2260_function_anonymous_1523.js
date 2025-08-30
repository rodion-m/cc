(up8, XS1) => {
  var {
    defineProperty: Cm2,
    getOwnPropertyDescriptor: OJ6,
    getOwnPropertyNames: RJ6
  } = Object;
  var TJ6 = Object.prototype.hasOwnProperty;
  var oX0 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of RJ6(B)) {
        if (!TJ6.call(A, G) && G !== Q) {
          Cm2(A, G, {
            get: () => B[G],
            enumerable: !(Z = OJ6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Um2 = (A, B, Q) => {
    oX0(A, B, "default");
    return Q && oX0(Q, B, "default");
  };
  var PJ6 = A => oX0(Cm2({}, "__esModule", {
    value: true
  }), A);
  var tX0 = {};
  XS1.exports = PJ6(tX0);
  Um2(tX0, Km2(), XS1.exports);
  Um2(tX0, Dm2(), XS1.exports);
}