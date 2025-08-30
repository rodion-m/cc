(ml8, Wf2) => {
  var {
    defineProperty: PP1,
    getOwnPropertyDescriptor: O36,
    getOwnPropertyNames: R36
  } = Object;
  var T36 = Object.prototype.hasOwnProperty;
  var P36 = (A, B) => PP1(A, "name", {
    value: B,
    configurable: true
  });
  var S36 = (A, B) => {
    for (var Q in B) {
      PP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var j36 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of R36(B)) {
        if (!T36.call(A, G) && G !== Q) {
          PP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = O36(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var y36 = A => j36(PP1({}, "__esModule", {
    value: true
  }), A);
  var Yf2 = {};
  S36(Yf2, {
    buildQueryString: () => If2
  });
  Wf2.exports = y36(Yf2);
  var YX0 = Gf2();
  function If2(A) {
    let B = [];
    for (let Q of Object.keys(A).sort()) {
      let Z = A[Q];
      Q = YX0.escapeUri(Q);
      if (Array.isArray(Z)) {
        for (let G = 0, Y = Z.length; G < Y; G++) {
          B.push(`${Q}=${YX0.escapeUri(Z[G])}`);
        }
      } else {
        let G = Q;
        if (Z || typeof Z === "string") {
          G += `=${YX0.escapeUri(Z)}`;
        }
        B.push(G);
      }
    }
    return B.join("&");
  }
  P36(If2, "buildQueryString");
}