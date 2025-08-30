(iC8, xfA) => {
  var {
    defineProperty: ME1,
    getOwnPropertyDescriptor: Oi9,
    getOwnPropertyNames: Ri9
  } = Object;
  var Ti9 = Object.prototype.hasOwnProperty;
  var Pi9 = (A, B) => ME1(A, "name", {
    value: B,
    configurable: true
  });
  var Si9 = (A, B) => {
    for (var Q in B) {
      ME1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var ji9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Ri9(B)) {
        if (!Ti9.call(A, G) && G !== Q) {
          ME1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Oi9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var yi9 = A => ji9(ME1({}, "__esModule", {
    value: true
  }), A);
  var _fA = {};
  Si9(_fA, {
    isArrayBuffer: () => ki9
  });
  xfA.exports = yi9(_fA);
  var ki9 = Pi9(A => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer");
}