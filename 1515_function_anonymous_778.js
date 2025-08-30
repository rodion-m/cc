(rX8, dKA) => {
  var {
    defineProperty: wD1,
    getOwnPropertyDescriptor: WJ9,
    getOwnPropertyNames: JJ9
  } = Object;
  var XJ9 = Object.prototype.hasOwnProperty;
  var uKA = (A, B) => wD1(A, "name", {
    value: B,
    configurable: true
  });
  var FJ9 = (A, B) => {
    for (var Q in B) {
      wD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var VJ9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of JJ9(B)) {
        if (!XJ9.call(A, G) && G !== Q) {
          wD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = WJ9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var KJ9 = A => VJ9(wD1({}, "__esModule", {
    value: true
  }), A);
  var mKA = {};
  FJ9(mKA, {
    getSmithyContext: () => HJ9,
    normalizeProvider: () => zJ9
  });
  dKA.exports = KJ9(mKA);
  var gKA = hKA();
  var HJ9 = uKA(A => A[gKA.SMITHY_CONTEXT_KEY] ||= {}, "getSmithyContext");
  var zJ9 = uKA(A => {
    if (typeof A === "function") {
      return A;
    }
    let B = Promise.resolve(A);
    return () => B;
  }, "normalizeProvider");
}