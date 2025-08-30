(yV8, KEA) => {
  var {
    defineProperty: zC1,
    getOwnPropertyDescriptor: zC9,
    getOwnPropertyNames: DC9
  } = Object;
  var CC9 = Object.prototype.hasOwnProperty;
  var ft1 = (A, B) => zC1(A, "name", {
    value: B,
    configurable: true
  });
  var UC9 = (A, B) => {
    for (var Q in B) {
      zC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var EC9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of DC9(B)) {
        if (!CC9.call(A, G) && G !== Q) {
          zC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = zC9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var $C9 = A => EC9(zC1({}, "__esModule", {
    value: true
  }), A);
  var FEA = {};
  UC9(FEA, {
    escapeUri: () => VEA,
    escapeUriPath: () => qC9
  });
  KEA.exports = $C9(FEA);
  var VEA = ft1(A => encodeURIComponent(A).replace(/[!'()*]/g, wC9), "escapeUri");
  var wC9 = ft1(A => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode");
  var qC9 = ft1(A => A.split("/").map(VEA).join("/"), "escapeUriPath");
}