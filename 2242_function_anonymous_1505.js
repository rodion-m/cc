(Gp8, mg2) => {
  var {
    defineProperty: nP1,
    getOwnPropertyDescriptor: FY6,
    getOwnPropertyNames: VY6
  } = Object;
  var KY6 = Object.prototype.hasOwnProperty;
  var HY6 = (A, B) => nP1(A, "name", {
    value: B,
    configurable: true
  });
  var zY6 = (A, B) => {
    for (var Q in B) {
      nP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var DY6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of VY6(B)) {
        if (!KY6.call(A, G) && G !== Q) {
          nP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = FY6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var CY6 = A => DY6(nP1({}, "__esModule", {
    value: true
  }), A);
  var ug2 = {};
  zY6(ug2, {
    isArrayBuffer: () => UY6
  });
  mg2.exports = CY6(ug2);
  var UY6 = HY6(A => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer");
}