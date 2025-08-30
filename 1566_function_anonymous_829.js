(jV8, JEA) => {
  var {
    defineProperty: HC1,
    getOwnPropertyDescriptor: IC9,
    getOwnPropertyNames: WC9
  } = Object;
  var JC9 = Object.prototype.hasOwnProperty;
  var XC9 = (A, B) => HC1(A, "name", {
    value: B,
    configurable: true
  });
  var FC9 = (A, B) => {
    for (var Q in B) {
      HC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var VC9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of WC9(B)) {
        if (!JC9.call(A, G) && G !== Q) {
          HC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = IC9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var KC9 = A => VC9(HC1({}, "__esModule", {
    value: true
  }), A);
  var WEA = {};
  FC9(WEA, {
    isArrayBuffer: () => HC9
  });
  JEA.exports = KC9(WEA);
  var HC9 = XC9(A => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer");
}