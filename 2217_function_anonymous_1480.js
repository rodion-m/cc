(Sl8, Eb2) => {
  var {
    defineProperty: EP1,
    getOwnPropertyDescriptor: Z76,
    getOwnPropertyNames: G76
  } = Object;
  var Y76 = Object.prototype.hasOwnProperty;
  var I76 = (A, B) => EP1(A, "name", {
    value: B,
    configurable: true
  });
  var W76 = (A, B) => {
    for (var Q in B) {
      EP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var J76 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of G76(B)) {
        if (!Y76.call(A, G) && G !== Q) {
          EP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Z76(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var X76 = A => J76(EP1({}, "__esModule", {
    value: true
  }), A);
  var Ub2 = {};
  W76(Ub2, {
    isArrayBuffer: () => F76
  });
  Eb2.exports = X76(Ub2);
  var F76 = I76(A => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer");
}