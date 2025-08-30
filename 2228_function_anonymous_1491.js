(ul8, Zf2) => {
  var {
    defineProperty: TP1,
    getOwnPropertyDescriptor: U36,
    getOwnPropertyNames: E36
  } = Object;
  var $36 = Object.prototype.hasOwnProperty;
  var GX0 = (A, B) => TP1(A, "name", {
    value: B,
    configurable: true
  });
  var w36 = (A, B) => {
    for (var Q in B) {
      TP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var q36 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of E36(B)) {
        if (!$36.call(A, G) && G !== Q) {
          TP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = U36(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var N36 = A => q36(TP1({}, "__esModule", {
    value: true
  }), A);
  var Bf2 = {};
  w36(Bf2, {
    escapeUri: () => Qf2,
    escapeUriPath: () => M36
  });
  Zf2.exports = N36(Bf2);
  var Qf2 = GX0(A => encodeURIComponent(A).replace(/[!'()*]/g, L36), "escapeUri");
  var L36 = GX0(A => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode");
  var M36 = GX0(A => A.split("/").map(Qf2).join("/"), "escapeUriPath");
}