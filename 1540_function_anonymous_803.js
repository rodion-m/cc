(jF8, hzA) => {
  var {
    defineProperty: bD1,
    getOwnPropertyDescriptor: aF9,
    getOwnPropertyNames: sF9
  } = Object;
  var rF9 = Object.prototype.hasOwnProperty;
  var oF9 = (A, B) => bD1(A, "name", {
    value: B,
    configurable: true
  });
  var tF9 = (A, B) => {
    for (var Q in B) {
      bD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var eF9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of sF9(B)) {
        if (!rF9.call(A, G) && G !== Q) {
          bD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = aF9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var AV9 = A => eF9(bD1({}, "__esModule", {
    value: true
  }), A);
  var bzA = {};
  tF9(bzA, {
    buildQueryString: () => fzA
  });
  hzA.exports = AV9(bzA);
  var ao1 = vzA();
  function fzA(A) {
    let B = [];
    for (let Q of Object.keys(A).sort()) {
      let Z = A[Q];
      Q = ao1.escapeUri(Q);
      if (Array.isArray(Z)) {
        for (let G = 0, Y = Z.length; G < Y; G++) {
          B.push(`${Q}=${ao1.escapeUri(Z[G])}`);
        }
      } else {
        let G = Q;
        if (Z || typeof Z === "string") {
          G += `=${ao1.escapeUri(Z)}`;
        }
        B.push(G);
      }
    }
    return B.join("&");
  }
  oF9(fzA, "buildQueryString");
}