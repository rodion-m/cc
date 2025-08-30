(TT8, rz2) => {
  var {
    defineProperty: sL1,
    getOwnPropertyDescriptor: Eh4,
    getOwnPropertyNames: $h4
  } = Object;
  var wh4 = Object.prototype.hasOwnProperty;
  var aL1 = (A, B) => sL1(A, "name", {
    value: B,
    configurable: true
  });
  var qh4 = (A, B) => {
    for (var Q in B) {
      sL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Nh4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of $h4(B)) {
        if (!wh4.call(A, G) && G !== Q) {
          sL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Eh4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Lh4 = A => Nh4(sL1({}, "__esModule", {
    value: true
  }), A);
  var nz2 = {};
  qh4(nz2, {
    addRecursionDetectionMiddlewareOptions: () => sz2,
    getRecursionDetectionPlugin: () => Th4,
    recursionDetectionMiddleware: () => az2
  });
  rz2.exports = Lh4(nz2);
  var Mh4 = bz();
  var TZ0 = "X-Amzn-Trace-Id";
  var Oh4 = "AWS_LAMBDA_FUNCTION_NAME";
  var Rh4 = "_X_AMZN_TRACE_ID";
  var az2 = aL1(A => B => async Q => {
    let {
      request: Z
    } = Q;
    if (!Mh4.HttpRequest.isInstance(Z) || A.runtime !== "node") {
      return B(Q);
    }
    let G = Object.keys(Z.headers ?? {}).find(J => J.toLowerCase() === TZ0.toLowerCase()) ?? TZ0;
    if (Z.headers.hasOwnProperty(G)) {
      return B(Q);
    }
    let Y = process.env[Oh4];
    let I = process.env[Rh4];
    let W = aL1(J => typeof J === "string" && J.length > 0, "nonEmptyString");
    if (W(Y) && W(I)) {
      Z.headers[TZ0] = I;
    }
    return B({
      ...Q,
      request: Z
    });
  }, "recursionDetectionMiddleware");
  var sz2 = {
    step: "build",
    tags: ["RECURSION_DETECTION"],
    name: "recursionDetectionMiddleware",
    override: true,
    priority: "low"
  };
  var Th4 = aL1(A => ({
    applyToStack: aL1(B => {
      B.add(az2(A), sz2);
    }, "applyToStack")
  }), "getRecursionDetectionPlugin");
}