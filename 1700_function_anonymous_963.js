(_C8, UbA) => {
  var {
    defineProperty: HE1,
    getOwnPropertyDescriptor: Hp9,
    getOwnPropertyNames: zp9
  } = Object;
  var Dp9 = Object.prototype.hasOwnProperty;
  var KE1 = (A, B) => HE1(A, "name", {
    value: B,
    configurable: true
  });
  var Cp9 = (A, B) => {
    for (var Q in B) {
      HE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Up9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of zp9(B)) {
        if (!Dp9.call(A, G) && G !== Q) {
          HE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Hp9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Ep9 = A => Up9(HE1({}, "__esModule", {
    value: true
  }), A);
  var zbA = {};
  Cp9(zbA, {
    addRecursionDetectionMiddlewareOptions: () => CbA,
    getRecursionDetectionPlugin: () => Np9,
    recursionDetectionMiddleware: () => DbA
  });
  UbA.exports = Ep9(zbA);
  var $p9 = HbA();
  var dA0 = "X-Amzn-Trace-Id";
  var wp9 = "AWS_LAMBDA_FUNCTION_NAME";
  var qp9 = "_X_AMZN_TRACE_ID";
  var DbA = KE1(A => B => async Q => {
    let {
      request: Z
    } = Q;
    if (!$p9.HttpRequest.isInstance(Z) || A.runtime !== "node") {
      return B(Q);
    }
    let G = Object.keys(Z.headers ?? {}).find(J => J.toLowerCase() === dA0.toLowerCase()) ?? dA0;
    if (Z.headers.hasOwnProperty(G)) {
      return B(Q);
    }
    let Y = process.env[wp9];
    let I = process.env[qp9];
    let W = KE1(J => typeof J === "string" && J.length > 0, "nonEmptyString");
    if (W(Y) && W(I)) {
      Z.headers[dA0] = I;
    }
    return B({
      ...Q,
      request: Z
    });
  }, "recursionDetectionMiddleware");
  var CbA = {
    step: "build",
    tags: ["RECURSION_DETECTION"],
    name: "recursionDetectionMiddleware",
    override: true,
    priority: "low"
  };
  var Np9 = KE1(A => ({
    applyToStack: KE1(B => {
      B.add(DbA(A), CbA);
    }, "applyToStack")
  }), "getRecursionDetectionPlugin");
}