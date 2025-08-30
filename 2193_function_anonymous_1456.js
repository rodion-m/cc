(Al8, pT1) => {
  var {
    defineProperty: $_2,
    getOwnPropertyDescriptor: q46,
    getOwnPropertyNames: N46
  } = Object;
  var L46 = Object.prototype.hasOwnProperty;
  var MJ0 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of N46(B)) {
        if (!L46.call(A, G) && G !== Q) {
          $_2(A, G, {
            get: () => B[G],
            enumerable: !(Z = q46(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var w_2 = (A, B, Q) => {
    MJ0(A, B, "default");
    return Q && MJ0(Q, B, "default");
  };
  var M46 = A => MJ0($_2({}, "__esModule", {
    value: true
  }), A);
  var OJ0 = {};
  pT1.exports = M46(OJ0);
  w_2(OJ0, D_2(), pT1.exports);
  w_2(OJ0, E_2(), pT1.exports);
}