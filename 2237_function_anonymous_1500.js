(el8, kh2) => {
  var {
    defineProperty: uP1,
    getOwnPropertyDescriptor: aG6,
    getOwnPropertyNames: sG6
  } = Object;
  var rG6 = Object.prototype.hasOwnProperty;
  var oG6 = (A, B) => uP1(A, "name", {
    value: B,
    configurable: true
  });
  var tG6 = (A, B) => {
    for (var Q in B) {
      uP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var eG6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of sG6(B)) {
        if (!rG6.call(A, G) && G !== Q) {
          uP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = aG6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var AY6 = A => eG6(uP1({}, "__esModule", {
    value: true
  }), A);
  var yh2 = {};
  tG6(yh2, {
    resolveEventStreamSerdeConfig: () => BY6
  });
  kh2.exports = AY6(yh2);
  var BY6 = oG6(A => Object.assign(A, {
    eventStreamMarshaller: A.eventStreamSerdeProvider(A)
  }), "resolveEventStreamSerdeConfig");
}