(xM8, uZ2) => {
  var {
    defineProperty: kN1,
    getOwnPropertyDescriptor: CL4,
    getOwnPropertyNames: UL4
  } = Object;
  var EL4 = Object.prototype.hasOwnProperty;
  var yN1 = (A, B) => kN1(A, "name", {
    value: B,
    configurable: true
  });
  var $L4 = (A, B) => {
    for (var Q in B) {
      kN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var wL4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of UL4(B)) {
        if (!EL4.call(A, G) && G !== Q) {
          kN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = CL4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var qL4 = A => wL4(kN1({}, "__esModule", {
    value: true
  }), A);
  var bZ2 = {};
  $L4(bZ2, {
    getHostHeaderPlugin: () => LL4,
    hostHeaderMiddleware: () => hZ2,
    hostHeaderMiddlewareOptions: () => gZ2,
    resolveHostHeaderConfig: () => fZ2
  });
  uZ2.exports = qL4(bZ2);
  var NL4 = pK();
  function fZ2(A) {
    return A;
  }
  yN1(fZ2, "resolveHostHeaderConfig");
  var hZ2 = yN1(A => B => async Q => {
    if (!NL4.HttpRequest.isInstance(Q.request)) {
      return B(Q);
    }
    let {
      request: Z
    } = Q;
    let {
      handlerProtocol: G = ""
    } = A.requestHandler.metadata || {};
    if (G.indexOf("h2") >= 0 && !Z.headers[":authority"]) {
      delete Z.headers.host;
      Z.headers[":authority"] = Z.hostname + (Z.port ? ":" + Z.port : "");
    } else if (!Z.headers.host) {
      let Y = Z.hostname;
      if (Z.port != null) {
        Y += `:${Z.port}`;
      }
      Z.headers.host = Y;
    }
    return B(Q);
  }, "hostHeaderMiddleware");
  var gZ2 = {
    name: "hostHeaderMiddleware",
    step: "build",
    priority: "low",
    tags: ["HOST"],
    override: true
  };
  var LL4 = yN1(A => ({
    applyToStack: yN1(B => {
      B.add(hZ2(A), gZ2);
    }, "applyToStack")
  }), "getHostHeaderPlugin");
}