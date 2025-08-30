(dV8, MC1) => {
  var {
    defineProperty: F$A,
    getOwnPropertyDescriptor: NU9,
    getOwnPropertyNames: LU9
  } = Object;
  var MU9 = Object.prototype.hasOwnProperty;
  var ot1 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of LU9(B)) {
        if (!MU9.call(A, G) && G !== Q) {
          F$A(A, G, {
            get: () => B[G],
            enumerable: !(Z = NU9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var V$A = (A, B, Q) => {
    ot1(A, B, "default");
    return Q && ot1(Q, B, "default");
  };
  var OU9 = A => ot1(F$A({}, "__esModule", {
    value: true
  }), A);
  var tt1 = {};
  MC1.exports = OU9(tt1);
  V$A(tt1, I$A(), MC1.exports);
  V$A(tt1, X$A(), MC1.exports);
}