(xl8, NP1) => {
  var {
    defineProperty: xb2,
    getOwnPropertyDescriptor: x76,
    getOwnPropertyNames: v76
  } = Object;
  var b76 = Object.prototype.hasOwnProperty;
  var oJ0 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of v76(B)) {
        if (!b76.call(A, G) && G !== Q) {
          xb2(A, G, {
            get: () => B[G],
            enumerable: !(Z = x76(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var vb2 = (A, B, Q) => {
    oJ0(A, B, "default");
    return Q && oJ0(Q, B, "default");
  };
  var f76 = A => oJ0(xb2({}, "__esModule", {
    value: true
  }), A);
  var tJ0 = {};
  NP1.exports = f76(tJ0);
  vb2(tJ0, Ob2(), NP1.exports);
  vb2(tJ0, _b2(), NP1.exports);
}