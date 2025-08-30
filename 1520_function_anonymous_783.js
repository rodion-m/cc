(WF8, EHA) => {
  var {
    defineProperty: TD1,
    getOwnPropertyDescriptor: ZX9,
    getOwnPropertyNames: GX9
  } = Object;
  var YX9 = Object.prototype.hasOwnProperty;
  var IX9 = (A, B) => TD1(A, "name", {
    value: B,
    configurable: true
  });
  var WX9 = (A, B) => {
    for (var Q in B) {
      TD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var JX9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of GX9(B)) {
        if (!YX9.call(A, G) && G !== Q) {
          TD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = ZX9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var XX9 = A => JX9(TD1({}, "__esModule", {
    value: true
  }), A);
  var UHA = {};
  WX9(UHA, {
    isArrayBuffer: () => FX9
  });
  EHA.exports = XX9(UHA);
  var FX9 = IX9(A => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer");
}