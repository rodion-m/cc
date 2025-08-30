(UN8, eA2) => {
  var {
    defineProperty: Tq1,
    getOwnPropertyDescriptor: gX4,
    getOwnPropertyNames: uX4
  } = Object;
  var mX4 = Object.prototype.hasOwnProperty;
  var Rq1 = (A, B) => Tq1(A, "name", {
    value: B,
    configurable: true
  });
  var dX4 = (A, B) => {
    for (var Q in B) {
      Tq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var cX4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of uX4(B)) {
        if (!mX4.call(A, G) && G !== Q) {
          Tq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = gX4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var lX4 = A => cX4(Tq1({}, "__esModule", {
    value: true
  }), A);
  var sA2 = {};
  dX4(sA2, {
    getHostHeaderPlugin: () => iX4,
    hostHeaderMiddleware: () => oA2,
    hostHeaderMiddlewareOptions: () => tA2,
    resolveHostHeaderConfig: () => rA2
  });
  eA2.exports = lX4(sA2);
  var pX4 = BV();
  function rA2(A) {
    return A;
  }
  Rq1(rA2, "resolveHostHeaderConfig");
  var oA2 = Rq1(A => B => async Q => {
    if (!pX4.HttpRequest.isInstance(Q.request)) {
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
  var tA2 = {
    name: "hostHeaderMiddleware",
    step: "build",
    priority: "low",
    tags: ["HOST"],
    override: true
  };
  var iX4 = Rq1(A => ({
    applyToStack: Rq1(B => {
      B.add(oA2(A), tA2);
    }, "applyToStack")
  }), "getHostHeaderPlugin");
}