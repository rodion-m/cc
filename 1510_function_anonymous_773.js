(pX8, VKA) => {
  var {
    defineProperty: KD1,
    getOwnPropertyDescriptor: zW9,
    getOwnPropertyNames: DW9
  } = Object;
  var CW9 = Object.prototype.hasOwnProperty;
  var VD1 = (A, B) => KD1(A, "name", {
    value: B,
    configurable: true
  });
  var UW9 = (A, B) => {
    for (var Q in B) {
      KD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var EW9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of DW9(B)) {
        if (!CW9.call(A, G) && G !== Q) {
          KD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = zW9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var $W9 = A => EW9(KD1({}, "__esModule", {
    value: true
  }), A);
  var WKA = {};
  UW9(WKA, {
    getHostHeaderPlugin: () => qW9,
    hostHeaderMiddleware: () => XKA,
    hostHeaderMiddlewareOptions: () => FKA,
    resolveHostHeaderConfig: () => JKA
  });
  VKA.exports = $W9(WKA);
  var wW9 = jK();
  function JKA(A) {
    return A;
  }
  VD1(JKA, "resolveHostHeaderConfig");
  var XKA = VD1(A => B => async Q => {
    if (!wW9.HttpRequest.isInstance(Q.request)) {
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
  var FKA = {
    name: "hostHeaderMiddleware",
    step: "build",
    priority: "low",
    tags: ["HOST"],
    override: true
  };
  var qW9 = VD1(A => ({
    applyToStack: VD1(B => {
      B.add(XKA(A), FKA);
    }, "applyToStack")
  }), "getHostHeaderPlugin");
}