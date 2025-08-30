(mF8, NDA) => {
  var {
    defineProperty: mD1,
    getOwnPropertyDescriptor: eV9,
    getOwnPropertyNames: AK9
  } = Object;
  var BK9 = Object.prototype.hasOwnProperty;
  var QK9 = (A, B) => mD1(A, "name", {
    value: B,
    configurable: true
  });
  var ZK9 = (A, B) => {
    for (var Q in B) {
      mD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var GK9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of AK9(B)) {
        if (!BK9.call(A, G) && G !== Q) {
          mD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = eV9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var YK9 = A => GK9(mD1({}, "__esModule", {
    value: true
  }), A);
  var wDA = {};
  ZK9(wDA, {
    buildQueryString: () => qDA
  });
  NDA.exports = YK9(wDA);
  var eo1 = $DA();
  function qDA(A) {
    let B = [];
    for (let Q of Object.keys(A).sort()) {
      let Z = A[Q];
      Q = eo1.escapeUri(Q);
      if (Array.isArray(Z)) {
        for (let G = 0, Y = Z.length; G < Y; G++) {
          B.push(`${Q}=${eo1.escapeUri(Z[G])}`);
        }
      } else {
        let G = Q;
        if (Z || typeof Z === "string") {
          G += `=${eo1.escapeUri(Z)}`;
        }
        B.push(G);
      }
    }
    return B.join("&");
  }
  QK9(qDA, "buildQueryString");
}