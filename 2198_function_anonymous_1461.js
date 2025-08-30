(Yl8, Yx2) => {
  var {
    defineProperty: eT1,
    getOwnPropertyDescriptor: C66,
    getOwnPropertyNames: U66
  } = Object;
  var E66 = Object.prototype.hasOwnProperty;
  var Zx2 = (A, B) => eT1(A, "name", {
    value: B,
    configurable: true
  });
  var $66 = (A, B) => {
    for (var Q in B) {
      eT1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var w66 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of U66(B)) {
        if (!E66.call(A, G) && G !== Q) {
          eT1(A, G, {
            get: () => B[G],
            enumerable: !(Z = C66(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var q66 = A => w66(eT1({}, "__esModule", {
    value: true
  }), A);
  var Gx2 = {};
  $66(Gx2, {
    getSmithyContext: () => N66,
    normalizeProvider: () => L66
  });
  Yx2.exports = q66(Gx2);
  var Qx2 = Bx2();
  var N66 = Zx2(A => A[Qx2.SMITHY_CONTEXT_KEY] ||= {}, "getSmithyContext");
  var L66 = Zx2(A => {
    if (typeof A === "function") {
      return A;
    }
    let B = Promise.resolve(A);
    return () => B;
  }, "normalizeProvider");
}