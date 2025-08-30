($N8, W22) => {
  var {
    defineProperty: jq1,
    getOwnPropertyDescriptor: AF4,
    getOwnPropertyNames: BF4
  } = Object;
  var QF4 = Object.prototype.hasOwnProperty;
  var Sq1 = (A, B) => jq1(A, "name", {
    value: B,
    configurable: true
  });
  var ZF4 = (A, B) => {
    for (var Q in B) {
      jq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var GF4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of BF4(B)) {
        if (!QF4.call(A, G) && G !== Q) {
          jq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = AF4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var YF4 = A => GF4(jq1({}, "__esModule", {
    value: true
  }), A);
  var G22 = {};
  ZF4(G22, {
    addRecursionDetectionMiddlewareOptions: () => I22,
    getRecursionDetectionPlugin: () => XF4,
    recursionDetectionMiddleware: () => Y22
  });
  W22.exports = YF4(G22);
  var IF4 = BV();
  var e40 = "X-Amzn-Trace-Id";
  var WF4 = "AWS_LAMBDA_FUNCTION_NAME";
  var JF4 = "_X_AMZN_TRACE_ID";
  var Y22 = Sq1(A => B => async Q => {
    let {
      request: Z
    } = Q;
    if (!IF4.HttpRequest.isInstance(Z) || A.runtime !== "node") {
      return B(Q);
    }
    let G = Object.keys(Z.headers ?? {}).find(J => J.toLowerCase() === e40.toLowerCase()) ?? e40;
    if (Z.headers.hasOwnProperty(G)) {
      return B(Q);
    }
    let Y = process.env[WF4];
    let I = process.env[JF4];
    let W = Sq1(J => typeof J === "string" && J.length > 0, "nonEmptyString");
    if (W(Y) && W(I)) {
      Z.headers[e40] = I;
    }
    return B({
      ...Q,
      request: Z
    });
  }, "recursionDetectionMiddleware");
  var I22 = {
    step: "build",
    tags: ["RECURSION_DETECTION"],
    name: "recursionDetectionMiddleware",
    override: true,
    priority: "low"
  };
  var XF4 = Sq1(A => ({
    applyToStack: Sq1(B => {
      B.add(Y22(A), I22);
    }, "applyToStack")
  }), "getRecursionDetectionPlugin");
}