qa0 => {
  var {
    _optionalChain: IK1
  } = EA();
  Object.defineProperty(qa0, "__esModule", {
    value: true
  });
  var wW = j9();
  var Bp = EA();
  var hSQ = wB1();
  var WK1 = Lp1();
  var gSQ = Tp1();
  var wa0 = $a0();
  function uSQ() {
    return function A(B, Q, Z) {
      let G = IK1([wW.getClient, "call", F => F(), "optionalAccess", F => F.getOptions, "call", F => F()]);
      if (!G || G.instrumenter !== "sentry" || IK1([B, "access", F => F.method, "optionalAccess", F => F.toUpperCase, "call", F => F()]) === "OPTIONS" || IK1([B, "access", F => F.method, "optionalAccess", F => F.toUpperCase, "call", F => F()]) === "HEAD") {
        return Z();
      }
      let Y = B.headers && Bp.isString(B.headers["sentry-trace"]) ? B.headers["sentry-trace"] : undefined;
      let I = IK1([B, "access", F => F.headers, "optionalAccess", F => F.baggage]);
      if (!wW.hasTracingEnabled(G)) {
        return Z();
      }
      let [W, J] = Bp.extractPathForTransaction(B, {
        path: true,
        method: true
      });
      let X = wW.continueTrace({
        sentryTrace: Y,
        baggage: I
      }, F => wW.startTransaction({
        name: W,
        op: "http.server",
        origin: "auto.http.node.tracingHandler",
        ...F,
        data: {
          [wW.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: J
        },
        metadata: {
          ...F.metadata,
          request: B
        }
      }, {
        request: Bp.extractRequestData(B)
      }));
      wW.getCurrentScope().setSpan(X);
      Q.__sentry_transaction = X;
      Q.once("finish", () => {
        setImmediate(() => {
          Bp.addRequestDataToTransaction(X, B);
          wW.setHttpStatus(X, Q.statusCode);
          X.end();
        });
      });
      Z();
    };
  }
  function mSQ(A = {}) {
    let B;
    if ("include" in A) {
      B = {
        include: A.include
      };
    } else {
      let {
        ip: Q,
        request: Z,
        transaction: G,
        user: Y
      } = A;
      if (Q || Z || G || Y) {
        B = {
          include: Bp.dropUndefinedKeys({
            ip: Q,
            request: Z,
            transaction: G,
            user: Y
          })
        };
      }
    }
    return B;
  }
  function dSQ(A) {
    let B = mSQ(A);
    let Q = wW.getClient();
    if (Q && WK1.isAutoSessionTrackingEnabled(Q)) {
      Q.initSessionFlusher();
      let Z = wW.getCurrentScope();
      if (Z.getSession()) {
        Z.setSession();
      }
    }
    return function Z(G, Y, I) {
      if (A && A.flushTimeout && A.flushTimeout > 0) {
        let W = Y.end;
        Y.end = function (J, X, F) {
          wW.flush(A.flushTimeout).then(() => {
            W.call(this, J, X, F);
          }).then(null, V => {
            if (hSQ.DEBUG_BUILD) {
              Bp.logger.error(V);
            }
            W.call(this, J, X, F);
          });
        };
      }
      wW.runWithAsyncContext(() => {
        let W = wW.getCurrentScope();
        W.setSDKProcessingMetadata({
          request: G,
          requestDataOptionsFromExpressHandler: B
        });
        let J = wW.getClient();
        if (WK1.isAutoSessionTrackingEnabled(J)) {
          W.setRequestSession({
            status: "ok"
          });
        }
        Y.once("finish", () => {
          let X = wW.getClient();
          if (WK1.isAutoSessionTrackingEnabled(X)) {
            setImmediate(() => {
              if (X && X._captureRequestSession) {
                X._captureRequestSession();
              }
            });
          }
        });
        I();
      });
    };
  }
  function cSQ(A) {
    let B = A.status || A.statusCode || A.status_code || A.output && A.output.statusCode;
    if (B) {
      return parseInt(B, 10);
    } else {
      return 500;
    }
  }
  function lSQ(A) {
    return cSQ(A) >= 500;
  }
  function pSQ(A) {
    return function B(Q, Z, G, Y) {
      if ((A && A.shouldHandleError || lSQ)(Q)) {
        wW.withScope(W => {
          W.setSDKProcessingMetadata({
            request: Z
          });
          let J = G.__sentry_transaction;
          if (J && !wW.getActiveSpan()) {
            W.setSpan(J);
          }
          let X = wW.getClient();
          if (X && WK1.isAutoSessionTrackingEnabled(X)) {
            if (X._sessionFlusher !== undefined) {
              let K = W.getRequestSession();
              if (K && K.status !== undefined) {
                K.status = "crashed";
              }
            }
          }
          let F = wW.captureException(Q, {
            mechanism: {
              type: "middleware",
              handled: false
            }
          });
          G.sentry = F;
          Y(Q);
        });
        return;
      }
      Y(Q);
    };
  }
  var iSQ = gSQ.trpcMiddleware;
  qa0.extractRequestData = wa0.extractRequestData;
  qa0.parseRequest = wa0.parseRequest;
  qa0.errorHandler = pSQ;
  qa0.requestHandler = dSQ;
  qa0.tracingHandler = uSQ;
  qa0.trpcMiddleware = iSQ;
}