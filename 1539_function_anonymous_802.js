(SF8, xzA) => {
  var {
    defineProperty: vD1,
    getOwnPropertyDescriptor: uF9,
    getOwnPropertyNames: mF9
  } = Object;
  var dF9 = Object.prototype.hasOwnProperty;
  var no1 = (A, B) => vD1(A, "name", {
    value: B,
    configurable: true
  });
  var cF9 = (A, B) => {
    for (var Q in B) {
      vD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var lF9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of mF9(B)) {
        if (!dF9.call(A, G) && G !== Q) {
          vD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = uF9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var pF9 = A => lF9(vD1({}, "__esModule", {
    value: true
  }), A);
  var kzA = {};
  cF9(kzA, {
    escapeUri: () => _zA,
    escapeUriPath: () => nF9
  });
  xzA.exports = pF9(kzA);
  var _zA = no1(A => encodeURIComponent(A).replace(/[!'()*]/g, iF9), "escapeUri");
  var iF9 = no1(A => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode");
  var nF9 = no1(A => A.split("/").map(_zA).join("/"), "escapeUriPath");
}