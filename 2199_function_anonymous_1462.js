(Il8, Jx2) => {
  var {
    defineProperty: AP1,
    getOwnPropertyDescriptor: M66,
    getOwnPropertyNames: O66
  } = Object;
  var R66 = Object.prototype.hasOwnProperty;
  var T66 = (A, B) => AP1(A, "name", {
    value: B,
    configurable: true
  });
  var P66 = (A, B) => {
    for (var Q in B) {
      AP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var S66 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of O66(B)) {
        if (!R66.call(A, G) && G !== Q) {
          AP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = M66(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var j66 = A => S66(AP1({}, "__esModule", {
    value: true
  }), A);
  var Wx2 = {};
  P66(Wx2, {
    isArrayBuffer: () => y66
  });
  Jx2.exports = j66(Wx2);
  var y66 = T66(A => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer");
}