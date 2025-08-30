(iK8, QNA) => {
  var {
    defineProperty: nC1,
    getOwnPropertyDescriptor: oN9,
    getOwnPropertyNames: tN9
  } = Object;
  var eN9 = Object.prototype.hasOwnProperty;
  var AL9 = (A, B) => nC1(A, "name", {
    value: B,
    configurable: true
  });
  var BL9 = (A, B) => {
    for (var Q in B) {
      nC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var QL9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of tN9(B)) {
        if (!eN9.call(A, G) && G !== Q) {
          nC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = oN9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var ZL9 = A => QL9(nC1({}, "__esModule", {
    value: true
  }), A);
  var ANA = {};
  BL9(ANA, {
    parseQueryString: () => BNA
  });
  QNA.exports = ZL9(ANA);
  function BNA(A) {
    let B = {};
    A = A.replace(/^\?/, "");
    if (A) {
      for (let Q of A.split("&")) {
        let [Z, G = null] = Q.split("=");
        Z = decodeURIComponent(Z);
        if (G) {
          G = decodeURIComponent(G);
        }
        if (!(Z in B)) {
          B[Z] = G;
        } else if (Array.isArray(B[Z])) {
          B[Z].push(G);
        } else {
          B[Z] = [B[Z], G];
        }
      }
    }
    return B;
  }
  AL9(BNA, "parseQueryString");
}