(mM8, cG2) => {
  var {
    defineProperty: cN1,
    getOwnPropertyDescriptor: KM4,
    getOwnPropertyNames: HM4
  } = Object;
  var zM4 = Object.prototype.hasOwnProperty;
  var B70 = (A, B) => cN1(A, "name", {
    value: B,
    configurable: true
  });
  var DM4 = (A, B) => {
    for (var Q in B) {
      cN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var CM4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of HM4(B)) {
        if (!zM4.call(A, G) && G !== Q) {
          cN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = KM4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var UM4 = A => CM4(cN1({}, "__esModule", {
    value: true
  }), A);
  var mG2 = {};
  DM4(mG2, {
    escapeUri: () => dG2,
    escapeUriPath: () => $M4
  });
  cG2.exports = UM4(mG2);
  var dG2 = B70(A => encodeURIComponent(A).replace(/[!'()*]/g, EM4), "escapeUri");
  var EM4 = B70(A => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode");
  var $M4 = B70(A => A.split("/").map(dG2).join("/"), "escapeUriPath");
}