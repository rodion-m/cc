(LN8, t22) => {
  var {
    defineProperty: fq1,
    getOwnPropertyDescriptor: TF4,
    getOwnPropertyNames: PF4
  } = Object;
  var SF4 = Object.prototype.hasOwnProperty;
  var jF4 = (A, B) => fq1(A, "name", {
    value: B,
    configurable: true
  });
  var yF4 = (A, B) => {
    for (var Q in B) {
      fq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var kF4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of PF4(B)) {
        if (!SF4.call(A, G) && G !== Q) {
          fq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = TF4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var _F4 = A => kF4(fq1({}, "__esModule", {
    value: true
  }), A);
  var o22 = {};
  yF4(o22, {
    isArrayBuffer: () => xF4
  });
  t22.exports = _F4(o22);
  var xF4 = jF4(A => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer");
}