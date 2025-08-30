(nK8, INA) => {
  var {
    defineProperty: aC1,
    getOwnPropertyDescriptor: GL9,
    getOwnPropertyNames: YL9
  } = Object;
  var IL9 = Object.prototype.hasOwnProperty;
  var WL9 = (A, B) => aC1(A, "name", {
    value: B,
    configurable: true
  });
  var JL9 = (A, B) => {
    for (var Q in B) {
      aC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var XL9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of YL9(B)) {
        if (!IL9.call(A, G) && G !== Q) {
          aC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = GL9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var FL9 = A => XL9(aC1({}, "__esModule", {
    value: true
  }), A);
  var GNA = {};
  JL9(GNA, {
    parseUrl: () => YNA
  });
  INA.exports = FL9(GNA);
  var VL9 = ZNA();
  var YNA = WL9(A => {
    if (typeof A === "string") {
      return YNA(new URL(A));
    }
    let {
      hostname: B,
      pathname: Q,
      port: Z,
      protocol: G,
      search: Y
    } = A;
    let I;
    if (Y) {
      I = VL9.parseQueryString(Y);
    }
    return {
      hostname: B,
      port: Z ? parseInt(Z) : undefined,
      protocol: G,
      path: Q,
      query: I
    };
  }, "parseUrl");
}