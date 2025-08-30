vs0 => {
  Object.defineProperty(vs0, "__esModule", {
    value: true
  });
  var UR = j9();
  var BN = EA();
  var JK1 = NB1();
  var Ss0 = "HttpClient";
  var vyQ = (A = {}) => {
    let B = {
      failedRequestStatusCodes: [[500, 599]],
      failedRequestTargets: [/.*/],
      ...A
    };
    return {
      name: Ss0,
      setupOnce() {},
      setup(Q) {
        lyQ(Q, B);
        pyQ(Q, B);
      }
    };
  };
  var js0 = UR.defineIntegration(vyQ);
  var byQ = UR.convertIntegrationFnToClass(Ss0, js0);
  function fyQ(A, B, Q, Z) {
    if (ks0(A, Q.status, Q.url)) {
      let G = iyQ(B, Z);
      let Y;
      let I;
      let W;
      let J;
      if (xs0()) {
        [{
          headers: Y,
          cookies: W
        }, {
          headers: I,
          cookies: J
        }] = [{
          cookieHeader: "Cookie",
          obj: G
        }, {
          cookieHeader: "Set-Cookie",
          obj: Q
        }].map(({
          cookieHeader: F,
          obj: V
        }) => {
          let K = uyQ(V.headers);
          let H;
          try {
            let z = K[F] || K[F.toLowerCase()] || undefined;
            if (z) {
              H = ys0(z);
            }
          } catch (z) {
            if (JK1.DEBUG_BUILD) {
              BN.logger.log(`Could not extract cookies from header ${F}`);
            }
          }
          return {
            headers: K,
            cookies: H
          };
        });
      }
      let X = _s0({
        url: G.url,
        method: G.method,
        status: Q.status,
        requestHeaders: Y,
        responseHeaders: I,
        requestCookies: W,
        responseCookies: J
      });
      UR.captureEvent(X);
    }
  }
  function hyQ(A, B, Q, Z) {
    if (ks0(A, B.status, B.responseURL)) {
      let G;
      let Y;
      let I;
      if (xs0()) {
        try {
          let J = B.getResponseHeader("Set-Cookie") || B.getResponseHeader("set-cookie") || undefined;
          if (J) {
            Y = ys0(J);
          }
        } catch (J) {
          if (JK1.DEBUG_BUILD) {
            BN.logger.log("Could not extract cookies from response headers");
          }
        }
        try {
          I = myQ(B);
        } catch (J) {
          if (JK1.DEBUG_BUILD) {
            BN.logger.log("Could not extract headers from response");
          }
        }
        G = Z;
      }
      let W = _s0({
        url: B.responseURL,
        method: Q,
        status: B.status,
        requestHeaders: G,
        responseHeaders: I,
        responseCookies: Y
      });
      UR.captureEvent(W);
    }
  }
  function gyQ(A) {
    if (A) {
      let B = A["Content-Length"] || A["content-length"];
      if (B) {
        return parseInt(B, 10);
      }
    }
    return;
  }
  function ys0(A) {
    return A.split("; ").reduce((B, Q) => {
      let [Z, G] = Q.split("=");
      B[Z] = G;
      return B;
    }, {});
  }
  function uyQ(A) {
    let B = {};
    A.forEach((Q, Z) => {
      B[Z] = Q;
    });
    return B;
  }
  function myQ(A) {
    let B = A.getAllResponseHeaders();
    if (!B) {
      return {};
    }
    return B.split(`\r
`).reduce((Q, Z) => {
      let [G, Y] = Z.split(": ");
      Q[G] = Y;
      return Q;
    }, {});
  }
  function dyQ(A, B) {
    return A.some(Q => {
      if (typeof Q === "string") {
        return B.includes(Q);
      }
      return Q.test(B);
    });
  }
  function cyQ(A, B) {
    return A.some(Q => {
      if (typeof Q === "number") {
        return Q === B;
      }
      return B >= Q[0] && B <= Q[1];
    });
  }
  function lyQ(A, B) {
    if (!BN.supportsNativeFetch()) {
      return;
    }
    BN.addFetchInstrumentationHandler(Q => {
      if (UR.getClient() !== A) {
        return;
      }
      let {
        response: Z,
        args: G
      } = Q;
      let [Y, I] = G;
      if (!Z) {
        return;
      }
      fyQ(B, Y, Z, I);
    });
  }
  function pyQ(A, B) {
    if (!("XMLHttpRequest" in BN.GLOBAL_OBJ)) {
      return;
    }
    BN.addXhrInstrumentationHandler(Q => {
      if (UR.getClient() !== A) {
        return;
      }
      let Z = Q.xhr;
      let G = Z[BN.SENTRY_XHR_DATA_KEY];
      if (!G) {
        return;
      }
      let {
        method: Y,
        request_headers: I
      } = G;
      try {
        hyQ(B, Z, Y, I);
      } catch (W) {
        if (JK1.DEBUG_BUILD) {
          BN.logger.warn("Error while extracting response event form XHR response", W);
        }
      }
    });
  }
  function ks0(A, B, Q) {
    return cyQ(A.failedRequestStatusCodes, B) && dyQ(A.failedRequestTargets, Q) && !UR.isSentryRequestUrl(Q, UR.getClient());
  }
  function _s0(A) {
    let B = `HTTP Client Error with status code: ${A.status}`;
    let Q = {
      message: B,
      exception: {
        values: [{
          type: "Error",
          value: B
        }]
      },
      request: {
        url: A.url,
        method: A.method,
        headers: A.requestHeaders,
        cookies: A.requestCookies
      },
      contexts: {
        response: {
          status_code: A.status,
          headers: A.responseHeaders,
          cookies: A.responseCookies,
          body_size: gyQ(A.responseHeaders)
        }
      }
    };
    BN.addExceptionMechanism(Q, {
      type: "http.client",
      handled: false
    });
    return Q;
  }
  function iyQ(A, B) {
    if (!B && A instanceof Request) {
      return A;
    }
    if (A instanceof Request && A.bodyUsed) {
      return A;
    }
    return new Request(A, B);
  }
  function xs0() {
    let A = UR.getClient();
    if (A) {
      return Boolean(A.getOptions().sendDefaultPii);
    } else {
      return false;
    }
  }
  vs0.HttpClient = byQ;
  vs0.httpClientIntegration = js0;
}