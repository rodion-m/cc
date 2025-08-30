(bl8, db2) => {
  var {
    defineProperty: MP1,
    getOwnPropertyDescriptor: l76,
    getOwnPropertyNames: p76
  } = Object;
  var i76 = Object.prototype.hasOwnProperty;
  var n76 = (A, B) => MP1(A, "name", {
    value: B,
    configurable: true
  });
  var a76 = (A, B) => {
    for (var Q in B) {
      MP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var s76 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of p76(B)) {
        if (!i76.call(A, G) && G !== Q) {
          MP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = l76(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var r76 = A => s76(MP1({}, "__esModule", {
    value: true
  }), A);
  var mb2 = {};
  a76(mb2, {
    isArrayBuffer: () => o76
  });
  db2.exports = r76(mb2);
  var o76 = n76(A => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer");
}