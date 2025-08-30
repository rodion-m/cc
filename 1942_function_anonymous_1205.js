(uM8, gG2) => {
  var {
    defineProperty: dN1,
    getOwnPropertyDescriptor: GM4,
    getOwnPropertyNames: YM4
  } = Object;
  var IM4 = Object.prototype.hasOwnProperty;
  var WM4 = (A, B) => dN1(A, "name", {
    value: B,
    configurable: true
  });
  var JM4 = (A, B) => {
    for (var Q in B) {
      dN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var XM4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of YM4(B)) {
        if (!IM4.call(A, G) && G !== Q) {
          dN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = GM4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var FM4 = A => XM4(dN1({}, "__esModule", {
    value: true
  }), A);
  var hG2 = {};
  JM4(hG2, {
    isArrayBuffer: () => VM4
  });
  gG2.exports = FM4(hG2);
  var VM4 = WM4(A => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer");
}