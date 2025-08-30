$l0 => {
  var {
    _optionalChain: I$
  } = EA();
  Object.defineProperty($l0, "__esModule", {
    value: true
  });
  var ul1 = j9();
  var $K = EA();
  var EV1 = EK();
  var IqQ = uj();
  class $V1 {
    static __initStatic() {
      this.id = "Express";
    }
    constructor(A = {}) {
      this.name = $V1.id;
      this._router = A.router || A.app;
      this._methods = (Array.isArray(A.methods) ? A.methods : []).concat("use");
    }
    setupOnce(A, B) {
      if (!this._router) {
        if (EV1.DEBUG_BUILD) {
          $K.logger.error("ExpressIntegration is missing an Express instance");
        }
        return;
      }
      if (IqQ.shouldDisableAutoInstrumentation(B)) {
        if (EV1.DEBUG_BUILD) {
          $K.logger.log("Express Integration is skipped because of instrumenter configuration.");
        }
        return;
      }
      XqQ(this._router, this._methods);
      FqQ(this._router);
    }
  }
  $V1.__initStatic();
  function Cl0(A, B) {
    let Q = A.length;
    switch (Q) {
      case 2:
        return function (Z, G) {
          let Y = G.__sentry_transaction;
          if (Y) {
            let I = Y.startChild({
              description: A.name,
              op: `middleware.express.${B}`,
              origin: "auto.middleware.express"
            });
            G.once("finish", () => {
              I.end();
            });
          }
          return A.call(this, Z, G);
        };
      case 3:
        return function (Z, G, Y) {
          let I = G.__sentry_transaction;
          let W = I$([I, "optionalAccess", J => J.startChild, "call", J => J({
            description: A.name,
            op: `middleware.express.${B}`,
            origin: "auto.middleware.express"
          })]);
          A.call(this, Z, G, function (...J) {
            I$([W, "optionalAccess", X => X.end, "call", X => X()]);
            Y.call(this, ...J);
          });
        };
      case 4:
        return function (Z, G, Y, I) {
          let W = Y.__sentry_transaction;
          let J = I$([W, "optionalAccess", X => X.startChild, "call", X => X({
            description: A.name,
            op: `middleware.express.${B}`,
            origin: "auto.middleware.express"
          })]);
          A.call(this, Z, G, Y, function (...X) {
            I$([J, "optionalAccess", F => F.end, "call", F => F()]);
            I.call(this, ...X);
          });
        };
      default:
        throw new Error(`Express middleware takes 2-4 arguments. Got: ${Q}`);
    }
  }
  function WqQ(A, B) {
    return A.map(Q => {
      if (typeof Q === "function") {
        return Cl0(Q, B);
      }
      if (Array.isArray(Q)) {
        return Q.map(Z => {
          if (typeof Z === "function") {
            return Cl0(Z, B);
          }
          return Z;
        });
      }
      return Q;
    });
  }
  function JqQ(A, B) {
    let Q = A[B];
    A[B] = function (...Z) {
      return Q.call(this, ...WqQ(Z, B));
    };
    return A;
  }
  function XqQ(A, B = []) {
    B.forEach(Q => JqQ(A, Q));
  }
  function FqQ(A) {
    let B = "settings" in A;
    if (B && A._router === undefined && A.lazyrouter) {
      A.lazyrouter();
    }
    let Q = B ? A._router : A;
    if (!Q) {
      if (EV1.DEBUG_BUILD) {
        $K.logger.debug("Cannot instrument router for URL Parameterization (did not find a valid router).");
      }
      if (EV1.DEBUG_BUILD) {
        $K.logger.debug("Routing instrumentation is currently only supported in Express 4.");
      }
      return;
    }
    let Z = Object.getPrototypeOf(Q);
    let G = Z.process_params;
    Z.process_params = function Y(I, W, J, X, F) {
      if (!J._reconstructedRoute) {
        J._reconstructedRoute = "";
      }
      let {
        layerRoutePath: V,
        isRegex: K,
        isArray: H,
        numExtraSegments: z
      } = VqQ(I);
      if (V || K || H) {
        J._hasParameters = true;
      }
      let D;
      if (V) {
        D = V;
      } else {
        D = El0(J.originalUrl, J._reconstructedRoute, I.path) || "";
      }
      let C = D.split("/").filter(N => N.length > 0 && (K || H || !N.includes("*"))).join("/");
      if (C && C.length > 0) {
        J._reconstructedRoute += `/${C}${K ? "/" : ""}`;
      }
      let w = $K.getNumberOfUrlSegments($K.stripUrlQueryAndFragment(J.originalUrl || "")) + z;
      let L = $K.getNumberOfUrlSegments(J._reconstructedRoute);
      if (w === L) {
        if (!J._hasParameters) {
          if (J._reconstructedRoute !== J.originalUrl) {
            J._reconstructedRoute = J.originalUrl ? $K.stripUrlQueryAndFragment(J.originalUrl) : J.originalUrl;
          }
        }
        let N = X.__sentry_transaction;
        let T = N && ul1.spanToJSON(N).data || {};
        if (N && T[ul1.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] !== "custom") {
          let M = J._reconstructedRoute || "/";
          let [P, _] = $K.extractPathForTransaction(J, {
            path: true,
            method: true,
            customRoute: M
          });
          N.updateName(P);
          N.setAttribute(ul1.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, _);
        }
      }
      return G.call(this, I, W, J, X, F);
    };
  }
  var Ul0 = (A, B, Q) => {
    if (!A || !B || !Q || Object.keys(Q).length === 0 || I$([Q, "access", X => X[0], "optionalAccess", X => X.offset]) === undefined || I$([Q, "access", X => X[0], "optionalAccess", X => X.offset]) === null) {
      return;
    }
    let Z = Q.sort((X, F) => X.offset - F.offset);
    let Y = new RegExp(B, `${B.flags}d`).exec(A);
    if (!Y || !Y.indices) {
      return;
    }
    let [, ...I] = Y.indices;
    if (I.length !== Z.length) {
      return;
    }
    let W = A;
    let J = 0;
    I.forEach((X, F) => {
      if (X) {
        let [V, K] = X;
        let H = W.substring(0, V - J);
        let z = `:${Z[F].name}`;
        let D = W.substring(K - J);
        W = H + z + D;
        J = J + (K - V - z.length);
      }
    });
    return W;
  };
  function VqQ(A) {
    let B = I$([A, "access", I => I.route, "optionalAccess", I => I.path]);
    let Q = $K.isRegExp(B);
    let Z = Array.isArray(B);
    if (!B) {
      let [I] = $K.GLOBAL_OBJ.process.versions.node.split(".").map(Number);
      if (I >= 16) {
        B = Ul0(A.path, A.regexp, A.keys);
      }
    }
    if (!B) {
      return {
        isRegex: Q,
        isArray: Z,
        numExtraSegments: 0
      };
    }
    let G = Z ? Math.max(KqQ(B) - $K.getNumberOfUrlSegments(A.path || ""), 0) : 0;
    return {
      layerRoutePath: HqQ(Z, B),
      isRegex: Q,
      isArray: Z,
      numExtraSegments: G
    };
  }
  function KqQ(A) {
    return A.reduce((B, Q) => {
      return B + $K.getNumberOfUrlSegments(Q.toString());
    }, 0);
  }
  function HqQ(A, B) {
    if (A) {
      return B.map(Q => Q.toString()).join(",");
    }
    return B && B.toString();
  }
  function El0(A, B, Q) {
    let Z = $K.stripUrlQueryAndFragment(A || "");
    let G = I$([Z, "optionalAccess", J => J.split, "call", J => J("/"), "access", J => J.filter, "call", J => J(X => !!X)]);
    let Y = 0;
    let I = I$([B, "optionalAccess", J => J.split, "call", J => J("/"), "access", J => J.filter, "call", J => J(X => !!X), "access", J => J.length]) || 0;
    return I$([Q, "optionalAccess", J => J.split, "call", J => J("/"), "access", J => J.filter, "call", J => J(X => {
      if (I$([G, "optionalAccess", F => F[I + Y]]) === X) {
        Y += 1;
        return true;
      }
      return false;
    }), "access", J => J.join, "call", J => J("/")]);
  }
  $l0.Express = $V1;
  $l0.extractOriginalRoute = Ul0;
  $l0.preventDuplicateSegments = El0;
}