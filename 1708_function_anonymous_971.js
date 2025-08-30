(nC8, hfA) => {
  var {
    defineProperty: OE1,
    getOwnPropertyDescriptor: _i9,
    getOwnPropertyNames: xi9
  } = Object;
  var vi9 = Object.prototype.hasOwnProperty;
  var pA0 = (A, B) => OE1(A, "name", {
    value: B,
    configurable: true
  });
  var bi9 = (A, B) => {
    for (var Q in B) {
      OE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var fi9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of xi9(B)) {
        if (!vi9.call(A, G) && G !== Q) {
          OE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = _i9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var hi9 = A => fi9(OE1({}, "__esModule", {
    value: true
  }), A);
  var bfA = {};
  bi9(bfA, {
    escapeUri: () => ffA,
    escapeUriPath: () => ui9
  });
  hfA.exports = hi9(bfA);
  var ffA = pA0(A => encodeURIComponent(A).replace(/[!'()*]/g, gi9), "escapeUri");
  var gi9 = pA0(A => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode");
  var ui9 = pA0(A => A.split("/").map(ffA).join("/"), "escapeUriPath");
}