(oc8, V_2) => {
  var {
    defineProperty: lT1,
    getOwnPropertyDescriptor: J46,
    getOwnPropertyNames: X46
  } = Object;
  var F46 = Object.prototype.hasOwnProperty;
  var V46 = (A, B) => lT1(A, "name", {
    value: B,
    configurable: true
  });
  var K46 = (A, B) => {
    for (var Q in B) {
      lT1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var H46 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of X46(B)) {
        if (!F46.call(A, G) && G !== Q) {
          lT1(A, G, {
            get: () => B[G],
            enumerable: !(Z = J46(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var z46 = A => H46(lT1({}, "__esModule", {
    value: true
  }), A);
  var X_2 = {};
  K46(X_2, {
    buildQueryString: () => F_2
  });
  V_2.exports = z46(X_2);
  var LJ0 = J_2();
  function F_2(A) {
    let B = [];
    for (let Q of Object.keys(A).sort()) {
      let Z = A[Q];
      Q = LJ0.escapeUri(Q);
      if (Array.isArray(Z)) {
        for (let G = 0, Y = Z.length; G < Y; G++) {
          B.push(`${Q}=${LJ0.escapeUri(Z[G])}`);
        }
      } else {
        let G = Q;
        if (Z || typeof Z === "string") {
          G += `=${LJ0.escapeUri(Z)}`;
        }
        B.push(G);
      }
    }
    return B.join("&");
  }
  V46(F_2, "buildQueryString");
}