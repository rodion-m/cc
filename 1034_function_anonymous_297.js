Sa0 => {
  Object.defineProperty(Sa0, "__esModule", {
    value: true
  });
  var qK = j9();
  var Ma0 = EA();
  function La0(A) {
    return A && A.statusCode !== undefined;
  }
  function eSQ(A) {
    return A && A.error !== undefined;
  }
  function AjQ(A) {
    qK.captureException(A, {
      mechanism: {
        type: "hapi",
        handled: false,
        data: {
          function: "hapiErrorPlugin"
        }
      }
    });
  }
  var Oa0 = {
    name: "SentryHapiErrorPlugin",
    version: qK.SDK_VERSION,
    register: async function (A) {
      A.events.on("request", (Q, Z) => {
        let G = qK.getActiveTransaction();
        if (eSQ(Z)) {
          AjQ(Z.error);
        }
        if (G) {
          G.setStatus("internal_error");
          G.end();
        }
      });
    }
  };
  var Ra0 = {
    name: "SentryHapiTracingPlugin",
    version: qK.SDK_VERSION,
    register: async function (A) {
      let B = A;
      B.ext("onPreHandler", (Q, Z) => {
        let G = qK.continueTrace({
          sentryTrace: Q.headers["sentry-trace"] || undefined,
          baggage: Q.headers.baggage || undefined
        }, Y => {
          return qK.startTransaction({
            ...Y,
            op: "hapi.request",
            name: Q.route.path,
            description: `${Q.route.method} ${Q.path}`
          });
        });
        qK.getCurrentScope().setSpan(G);
        return Z.continue;
      });
      B.ext("onPreResponse", (Q, Z) => {
        let G = qK.getActiveTransaction();
        if (Q.response && La0(Q.response) && G) {
          let Y = Q.response;
          Y.header("sentry-trace", qK.spanToTraceHeader(G));
          let I = Ma0.dynamicSamplingContextToSentryBaggageHeader(qK.getDynamicSamplingContextFromSpan(G));
          if (I) {
            Y.header("baggage", I);
          }
        }
        return Z.continue;
      });
      B.ext("onPostHandler", (Q, Z) => {
        let G = qK.getActiveTransaction();
        if (G) {
          if (Q.response && La0(Q.response)) {
            qK.setHttpStatus(G, Q.response.statusCode);
          }
          G.end();
        }
        return Z.continue;
      });
    }
  };
  var Ta0 = "Hapi";
  var BjQ = (A = {}) => {
    let B = A.server;
    return {
      name: Ta0,
      setupOnce() {
        if (!B) {
          return;
        }
        Ma0.fill(B, "start", Q => {
          return async function () {
            await this.register(Ra0);
            await this.register(Oa0);
            return Q.apply(this);
          };
        });
      }
    };
  };
  var Pa0 = qK.defineIntegration(BjQ);
  var QjQ = qK.convertIntegrationFnToClass(Ta0, Pa0);
  Sa0.Hapi = QjQ;
  Sa0.hapiErrorPlugin = Oa0;
  Sa0.hapiIntegration = Pa0;
  Sa0.hapiTracingPlugin = Ra0;
}