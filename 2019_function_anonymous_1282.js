(ST8, JD2) => {
  var {
    defineProperty: tL1,
    getOwnPropertyDescriptor: hh4,
    getOwnPropertyNames: gh4
  } = Object;
  var uh4 = Object.prototype.hasOwnProperty;
  var mh4 = (A, B) => tL1(A, "name", {
    value: B,
    configurable: true
  });
  var dh4 = (A, B) => {
    for (var Q in B) {
      tL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var ch4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of gh4(B)) {
        if (!uh4.call(A, G) && G !== Q) {
          tL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = hh4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var lh4 = A => ch4(tL1({}, "__esModule", {
    value: true
  }), A);
  var WD2 = {};
  dh4(WD2, {
    isArrayBuffer: () => ph4
  });
  JD2.exports = lh4(WD2);
  var ph4 = mh4(A => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer");
}