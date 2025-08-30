(RC8, nvA) => {
  var {
    defineProperty: WE1,
    getOwnPropertyDescriptor: Sl9,
    getOwnPropertyNames: jl9
  } = Object;
  var yl9 = Object.prototype.hasOwnProperty;
  var IE1 = (A, B) => WE1(A, "name", {
    value: B,
    configurable: true
  });
  var kl9 = (A, B) => {
    for (var Q in B) {
      WE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var _l9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of jl9(B)) {
        if (!yl9.call(A, G) && G !== Q) {
          WE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Sl9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var xl9 = A => _l9(WE1({}, "__esModule", {
    value: true
  }), A);
  var cvA = {};
  kl9(cvA, {
    getHostHeaderPlugin: () => bl9,
    hostHeaderMiddleware: () => pvA,
    hostHeaderMiddlewareOptions: () => ivA,
    resolveHostHeaderConfig: () => lvA
  });
  nvA.exports = xl9(cvA);
  var vl9 = dvA();
  function lvA(A) {
    return A;
  }
  IE1(lvA, "resolveHostHeaderConfig");
  var pvA = IE1(A => B => async Q => {
    if (!vl9.HttpRequest.isInstance(Q.request)) {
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
  var ivA = {
    name: "hostHeaderMiddleware",
    step: "build",
    priority: "low",
    tags: ["HOST"],
    override: true
  };
  var bl9 = IE1(A => ({
    applyToStack: IE1(B => {
      B.add(pvA(A), ivA);
    }, "applyToStack")
  }), "getHostHeaderPlugin");
}