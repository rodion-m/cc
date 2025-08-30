(MN8, QB2) => {
  var {
    defineProperty: hq1,
    getOwnPropertyDescriptor: vF4,
    getOwnPropertyNames: bF4
  } = Object;
  var fF4 = Object.prototype.hasOwnProperty;
  var Q60 = (A, B) => hq1(A, "name", {
    value: B,
    configurable: true
  });
  var hF4 = (A, B) => {
    for (var Q in B) {
      hq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var gF4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of bF4(B)) {
        if (!fF4.call(A, G) && G !== Q) {
          hq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = vF4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var uF4 = A => gF4(hq1({}, "__esModule", {
    value: true
  }), A);
  var AB2 = {};
  hF4(AB2, {
    escapeUri: () => BB2,
    escapeUriPath: () => dF4
  });
  QB2.exports = uF4(AB2);
  var BB2 = Q60(A => encodeURIComponent(A).replace(/[!'()*]/g, mF4), "escapeUri");
  var mF4 = Q60(A => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode");
  var dF4 = Q60(A => A.split("/").map(BB2).join("/"), "escapeUriPath");
}