(OT8, dz2) => {
  var {
    defineProperty: lL1,
    getOwnPropertyDescriptor: Zh4,
    getOwnPropertyNames: Gh4
  } = Object;
  var Yh4 = Object.prototype.hasOwnProperty;
  var cL1 = (A, B) => lL1(A, "name", {
    value: B,
    configurable: true
  });
  var Ih4 = (A, B) => {
    for (var Q in B) {
      lL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Wh4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Gh4(B)) {
        if (!Yh4.call(A, G) && G !== Q) {
          lL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Zh4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Jh4 = A => Wh4(lL1({}, "__esModule", {
    value: true
  }), A);
  var hz2 = {};
  Ih4(hz2, {
    getHostHeaderPlugin: () => Fh4,
    hostHeaderMiddleware: () => uz2,
    hostHeaderMiddlewareOptions: () => mz2,
    resolveHostHeaderConfig: () => gz2
  });
  dz2.exports = Jh4(hz2);
  var Xh4 = bz();
  function gz2(A) {
    return A;
  }
  cL1(gz2, "resolveHostHeaderConfig");
  var uz2 = cL1(A => B => async Q => {
    if (!Xh4.HttpRequest.isInstance(Q.request)) {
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
  var mz2 = {
    name: "hostHeaderMiddleware",
    step: "build",
    priority: "low",
    tags: ["HOST"],
    override: true
  };
  var Fh4 = cL1(A => ({
    applyToStack: cL1(B => {
      B.add(uz2(A), mz2);
    }, "applyToStack")
  }), "getHostHeaderPlugin");
}