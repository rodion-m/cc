(rc8, W_2) => {
  var {
    defineProperty: cT1,
    getOwnPropertyDescriptor: A46,
    getOwnPropertyNames: B46
  } = Object;
  var Q46 = Object.prototype.hasOwnProperty;
  var NJ0 = (A, B) => cT1(A, "name", {
    value: B,
    configurable: true
  });
  var Z46 = (A, B) => {
    for (var Q in B) {
      cT1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var G46 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of B46(B)) {
        if (!Q46.call(A, G) && G !== Q) {
          cT1(A, G, {
            get: () => B[G],
            enumerable: !(Z = A46(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Y46 = A => G46(cT1({}, "__esModule", {
    value: true
  }), A);
  var Y_2 = {};
  Z46(Y_2, {
    escapeUri: () => I_2,
    escapeUriPath: () => W46
  });
  W_2.exports = Y46(Y_2);
  var I_2 = NJ0(A => encodeURIComponent(A).replace(/[!'()*]/g, I46), "escapeUri");
  var I46 = NJ0(A => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode");
  var W46 = NJ0(A => A.split("/").map(I_2).join("/"), "escapeUriPath");
}