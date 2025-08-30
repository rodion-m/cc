(jT8, KD2) => {
  var {
    defineProperty: eL1,
    getOwnPropertyDescriptor: ih4,
    getOwnPropertyNames: nh4
  } = Object;
  var ah4 = Object.prototype.hasOwnProperty;
  var PZ0 = (A, B) => eL1(A, "name", {
    value: B,
    configurable: true
  });
  var sh4 = (A, B) => {
    for (var Q in B) {
      eL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var rh4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of nh4(B)) {
        if (!ah4.call(A, G) && G !== Q) {
          eL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = ih4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var oh4 = A => rh4(eL1({}, "__esModule", {
    value: true
  }), A);
  var FD2 = {};
  sh4(FD2, {
    escapeUri: () => VD2,
    escapeUriPath: () => eh4
  });
  KD2.exports = oh4(FD2);
  var VD2 = PZ0(A => encodeURIComponent(A).replace(/[!'()*]/g, th4), "escapeUri");
  var th4 = PZ0(A => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode");
  var eh4 = PZ0(A => A.split("/").map(VD2).join("/"), "escapeUriPath");
}