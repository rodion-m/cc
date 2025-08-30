(Fl8, Rx2) => {
  var {
    defineProperty: GP1,
    getOwnPropertyDescriptor: B56,
    getOwnPropertyNames: Q56
  } = Object;
  var Z56 = Object.prototype.hasOwnProperty;
  var xJ0 = (A, B) => GP1(A, "name", {
    value: B,
    configurable: true
  });
  var G56 = (A, B) => {
    for (var Q in B) {
      GP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Y56 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Q56(B)) {
        if (!Z56.call(A, G) && G !== Q) {
          GP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = B56(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var I56 = A => Y56(GP1({}, "__esModule", {
    value: true
  }), A);
  var Mx2 = {};
  G56(Mx2, {
    escapeUri: () => Ox2,
    escapeUriPath: () => J56
  });
  Rx2.exports = I56(Mx2);
  var Ox2 = xJ0(A => encodeURIComponent(A).replace(/[!'()*]/g, W56), "escapeUri");
  var W56 = xJ0(A => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode");
  var J56 = xJ0(A => A.split("/").map(Ox2).join("/"), "escapeUriPath");
}