hg0 => {
  Object.defineProperty(hg0, "__esModule", {
    value: true
  });
  var fGQ = kg0();
  var hGQ = mq();
  var xg0 = rD();
  var gGQ = Y$();
  var uGQ = f21();
  var mGQ = Rc1();
  var dGQ = {
    ip: false,
    request: true,
    transaction: true,
    user: true
  };
  var cGQ = ["cookies", "data", "headers", "method", "query_string", "url"];
  var vg0 = ["id", "username", "email"];
  function lGQ(A, B, Q) {
    if (!A) {
      return;
    }
    if (!A.metadata.source || A.metadata.source === "url") {
      let [Z, G] = jF1(B, {
        path: true,
        method: true
      });
      A.updateName(Z);
      A.setMetadata({
        source: G
      });
    }
    A.setAttribute("url", B.originalUrl || B.url);
    if (B.baseUrl) {
      A.setAttribute("baseUrl", B.baseUrl);
    }
    A.setData("query", bg0(B, Q));
  }
  function jF1(A, B = {}) {
    let Q = A.method && A.method.toUpperCase();
    let Z = "";
    let G = "url";
    if (B.customRoute || A.route) {
      Z = B.customRoute || `${A.baseUrl || ""}${A.route && A.route.path}`;
      G = "route";
    } else if (A.originalUrl || A.url) {
      Z = mGQ.stripUrlQueryAndFragment(A.originalUrl || A.url || "");
    }
    let Y = "";
    if (B.method && Q) {
      Y += Q;
    }
    if (B.method && B.path) {
      Y += " ";
    }
    if (B.path && Z) {
      Y += Z;
    }
    return [Y, G];
  }
  function pGQ(A, B) {
    switch (B) {
      case "path":
        return jF1(A, {
          path: true
        })[0];
      case "handler":
        return A.route && A.route.stack && A.route.stack[0] && A.route.stack[0].name || "<anonymous>";
      case "methodPath":
      default:
        {
          let Q = A._reconstructedRoute ? A._reconstructedRoute : undefined;
          return jF1(A, {
            path: true,
            method: true,
            customRoute: Q
          })[0];
        }
    }
  }
  function iGQ(A, B) {
    let Q = {};
    (Array.isArray(B) ? B : vg0).forEach(G => {
      if (A && G in A) {
        Q[G] = A[G];
      }
    });
    return Q;
  }
  function Tc1(A, B) {
    let {
      include: Q = cGQ,
      deps: Z
    } = B || {};
    let G = {};
    let Y = A.headers || {};
    let I = A.method;
    let W = Y.host || A.hostname || A.host || "<no host>";
    let J = A.protocol === "https" || A.socket && A.socket.encrypted ? "https" : "http";
    let X = A.originalUrl || A.url || "";
    let F = X.startsWith(J) ? X : `${J}://${W}${X}`;
    Q.forEach(V => {
      switch (V) {
        case "headers":
          {
            G.headers = Y;
            if (!Q.includes("cookies")) {
              delete G.headers.cookie;
            }
            break;
          }
        case "method":
          {
            G.method = I;
            break;
          }
        case "url":
          {
            G.url = F;
            break;
          }
        case "cookies":
          {
            G.cookies = A.cookies || Y.cookie && fGQ.parseCookie(Y.cookie) || {};
            break;
          }
        case "query_string":
          {
            G.query_string = bg0(A, Z);
            break;
          }
        case "data":
          {
            if (I === "GET" || I === "HEAD") {
              break;
            }
            if (A.body !== undefined) {
              G.data = xg0.isString(A.body) ? A.body : JSON.stringify(uGQ.normalize(A.body));
            }
            break;
          }
        default:
          if ({}.hasOwnProperty.call(A, V)) {
            G[V] = A[V];
          }
      }
    });
    return G;
  }
  function nGQ(A, B, Q) {
    let Z = {
      ...dGQ,
      ...(Q && Q.include)
    };
    if (Z.request) {
      let G = Array.isArray(Z.request) ? Tc1(B, {
        include: Z.request,
        deps: Q && Q.deps
      }) : Tc1(B, {
        deps: Q && Q.deps
      });
      A.request = {
        ...A.request,
        ...G
      };
    }
    if (Z.user) {
      let G = B.user && xg0.isPlainObject(B.user) ? iGQ(B.user, Z.user) : {};
      if (Object.keys(G).length) {
        A.user = {
          ...A.user,
          ...G
        };
      }
    }
    if (Z.ip) {
      let G = B.ip || B.socket && B.socket.remoteAddress;
      if (G) {
        A.user = {
          ...A.user,
          ip_address: G
        };
      }
    }
    if (Z.transaction && !A.transaction) {
      A.transaction = pGQ(B, Z.transaction);
    }
    return A;
  }
  function bg0(A, B) {
    let Q = A.originalUrl || A.url || "";
    if (!Q) {
      return;
    }
    if (Q.startsWith("/")) {
      Q = `http://dogs.are.great${Q}`;
    }
    try {
      return A.query || typeof URL !== "undefined" && new URL(Q).search.slice(1) || B && B.url && B.url.parse(Q).query || undefined;
    } catch (Z) {
      return;
    }
  }
  function fg0(A) {
    let B = {};
    try {
      A.forEach((Q, Z) => {
        if (typeof Q === "string") {
          B[Z] = Q;
        }
      });
    } catch (Q) {
      if (hGQ.DEBUG_BUILD) {
        gGQ.logger.warn("Sentry failed extracting headers from a request object. If you see this, please file an issue.");
      }
    }
    return B;
  }
  function aGQ(A) {
    let B = fg0(A.headers);
    return {
      method: A.method,
      url: A.url,
      headers: B
    };
  }
  hg0.DEFAULT_USER_INCLUDES = vg0;
  hg0.addRequestDataToEvent = nGQ;
  hg0.addRequestDataToTransaction = lGQ;
  hg0.extractPathForTransaction = jF1;
  hg0.extractRequestData = Tc1;
  hg0.winterCGHeadersToDict = fg0;
  hg0.winterCGRequestToRequestData = aGQ;
}