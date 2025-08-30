(nX8, $KA) => {
  var {
    defineProperty: DD1,
    getOwnPropertyDescriptor: SW9,
    getOwnPropertyNames: jW9
  } = Object;
  var yW9 = Object.prototype.hasOwnProperty;
  var zD1 = (A, B) => DD1(A, "name", {
    value: B,
    configurable: true
  });
  var kW9 = (A, B) => {
    for (var Q in B) {
      DD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var _W9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of jW9(B)) {
        if (!yW9.call(A, G) && G !== Q) {
          DD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = SW9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var xW9 = A => _W9(DD1({}, "__esModule", {
    value: true
  }), A);
  var CKA = {};
  kW9(CKA, {
    addRecursionDetectionMiddlewareOptions: () => EKA,
    getRecursionDetectionPlugin: () => hW9,
    recursionDetectionMiddleware: () => UKA
  });
  $KA.exports = xW9(CKA);
  var vW9 = jK();
  var ho1 = "X-Amzn-Trace-Id";
  var bW9 = "AWS_LAMBDA_FUNCTION_NAME";
  var fW9 = "_X_AMZN_TRACE_ID";
  var UKA = zD1(A => B => async Q => {
    let {
      request: Z
    } = Q;
    if (!vW9.HttpRequest.isInstance(Z) || A.runtime !== "node") {
      return B(Q);
    }
    let G = Object.keys(Z.headers ?? {}).find(J => J.toLowerCase() === ho1.toLowerCase()) ?? ho1;
    if (Z.headers.hasOwnProperty(G)) {
      return B(Q);
    }
    let Y = process.env[bW9];
    let I = process.env[fW9];
    let W = zD1(J => typeof J === "string" && J.length > 0, "nonEmptyString");
    if (W(Y) && W(I)) {
      Z.headers[ho1] = I;
    }
    return B({
      ...Q,
      request: Z
    });
  }, "recursionDetectionMiddleware");
  var EKA = {
    step: "build",
    tags: ["RECURSION_DETECTION"],
    name: "recursionDetectionMiddleware",
    override: true,
    priority: "low"
  };
  var hW9 = zD1(A => ({
    applyToStack: zD1(B => {
      B.add(UKA(A), EKA);
    }, "applyToStack")
  }), "getRecursionDetectionPlugin");
}