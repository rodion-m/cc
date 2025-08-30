(bM8, aZ2) => {
  var {
    defineProperty: vN1,
    getOwnPropertyDescriptor: yL4,
    getOwnPropertyNames: kL4
  } = Object;
  var _L4 = Object.prototype.hasOwnProperty;
  var xN1 = (A, B) => vN1(A, "name", {
    value: B,
    configurable: true
  });
  var xL4 = (A, B) => {
    for (var Q in B) {
      vN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var vL4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of kL4(B)) {
        if (!_L4.call(A, G) && G !== Q) {
          vN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = yL4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var bL4 = A => vL4(vN1({}, "__esModule", {
    value: true
  }), A);
  var pZ2 = {};
  xL4(pZ2, {
    addRecursionDetectionMiddlewareOptions: () => nZ2,
    getRecursionDetectionPlugin: () => uL4,
    recursionDetectionMiddleware: () => iZ2
  });
  aZ2.exports = bL4(pZ2);
  var fL4 = pK();
  var t80 = "X-Amzn-Trace-Id";
  var hL4 = "AWS_LAMBDA_FUNCTION_NAME";
  var gL4 = "_X_AMZN_TRACE_ID";
  var iZ2 = xN1(A => B => async Q => {
    let {
      request: Z
    } = Q;
    if (!fL4.HttpRequest.isInstance(Z) || A.runtime !== "node") {
      return B(Q);
    }
    let G = Object.keys(Z.headers ?? {}).find(J => J.toLowerCase() === t80.toLowerCase()) ?? t80;
    if (Z.headers.hasOwnProperty(G)) {
      return B(Q);
    }
    let Y = process.env[hL4];
    let I = process.env[gL4];
    let W = xN1(J => typeof J === "string" && J.length > 0, "nonEmptyString");
    if (W(Y) && W(I)) {
      Z.headers[t80] = I;
    }
    return B({
      ...Q,
      request: Z
    });
  }, "recursionDetectionMiddleware");
  var nZ2 = {
    step: "build",
    tags: ["RECURSION_DETECTION"],
    name: "recursionDetectionMiddleware",
    override: true,
    priority: "low"
  };
  var uL4 = xN1(A => ({
    applyToStack: xN1(B => {
      B.add(iZ2(A), nZ2);
    }, "applyToStack")
  }), "getRecursionDetectionPlugin");
}