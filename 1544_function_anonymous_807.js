(uF8, EDA) => {
  var {
    defineProperty: uD1,
    getOwnPropertyDescriptor: pV9,
    getOwnPropertyNames: iV9
  } = Object;
  var nV9 = Object.prototype.hasOwnProperty;
  var to1 = (A, B) => uD1(A, "name", {
    value: B,
    configurable: true
  });
  var aV9 = (A, B) => {
    for (var Q in B) {
      uD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var sV9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of iV9(B)) {
        if (!nV9.call(A, G) && G !== Q) {
          uD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = pV9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var rV9 = A => sV9(uD1({}, "__esModule", {
    value: true
  }), A);
  var CDA = {};
  aV9(CDA, {
    escapeUri: () => UDA,
    escapeUriPath: () => tV9
  });
  EDA.exports = rV9(CDA);
  var UDA = to1(A => encodeURIComponent(A).replace(/[!'()*]/g, oV9), "escapeUri");
  var oV9 = to1(A => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode");
  var tV9 = to1(A => A.split("/").map(UDA).join("/"), "escapeUriPath");
}