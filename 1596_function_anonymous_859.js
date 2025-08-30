(bK8, UqA) => {
  var {
    defineProperty: uC1,
    getOwnPropertyDescriptor: vq9,
    getOwnPropertyNames: bq9
  } = Object;
  var fq9 = Object.prototype.hasOwnProperty;
  var zqA = (A, B) => uC1(A, "name", {
    value: B,
    configurable: true
  });
  var hq9 = (A, B) => {
    for (var Q in B) {
      uC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var gq9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of bq9(B)) {
        if (!fq9.call(A, G) && G !== Q) {
          uC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = vq9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var uq9 = A => gq9(uC1({}, "__esModule", {
    value: true
  }), A);
  var DqA = {};
  hq9(DqA, {
    contentLengthMiddleware: () => Le1,
    contentLengthMiddlewareOptions: () => CqA,
    getContentLengthPlugin: () => dq9
  });
  UqA.exports = uq9(DqA);
  var mq9 = KqA();
  var HqA = "content-length";
  function Le1(A) {
    return B => async Q => {
      let Z = Q.request;
      if (mq9.HttpRequest.isInstance(Z)) {
        let {
          body: G,
          headers: Y
        } = Z;
        if (G && Object.keys(Y).map(I => I.toLowerCase()).indexOf(HqA) === -1) {
          try {
            let I = A(G);
            Z.headers = {
              ...Z.headers,
              [HqA]: String(I)
            };
          } catch (I) {}
        }
      }
      return B({
        ...Q,
        request: Z
      });
    };
  }
  zqA(Le1, "contentLengthMiddleware");
  var CqA = {
    step: "build",
    tags: ["SET_CONTENT_LENGTH", "CONTENT_LENGTH"],
    name: "contentLengthMiddleware",
    override: true
  };
  var dq9 = zqA(A => ({
    applyToStack: B => {
      B.add(Le1(A.bodyLengthChecker), CqA);
    }
  }), "getContentLengthPlugin");
}