op0 => {
  Object.defineProperty(op0, "__esModule", {
    value: true
  });
  var X$ = j9();
  var zR = EA();
  var cj = EK();
  var qMQ = il1();
  var ip0 = sl();
  var DB1 = Ap1();
  var ap0 = vV1();
  var NMQ = pp0();
  var Rf = eH();
  var sp0 = "BrowserTracing";
  var LMQ = {
    ...X$.TRACING_DEFAULTS,
    markBackgroundTransactions: true,
    routingInstrumentation: NMQ.instrumentRoutingWithDefaults,
    startTransactionOnLocationChange: true,
    startTransactionOnPageLoad: true,
    enableLongTask: true,
    enableInp: false,
    interactionsSampleRate: 1,
    _experiments: {},
    ...ap0.defaultRequestInstrumentationOptions
  };
  var np0 = 10;
  class rp0 {
    constructor(A) {
      this.name = sp0;
      this._hasSetTracePropagationTargets = false;
      X$.addTracingExtensions();
      if (cj.DEBUG_BUILD) {
        this._hasSetTracePropagationTargets = !!A && (!!A.tracePropagationTargets || !!A.tracingOrigins);
      }
      this.options = {
        ...LMQ,
        ...A
      };
      if (this.options._experiments.enableLongTask !== undefined) {
        this.options.enableLongTask = this.options._experiments.enableLongTask;
      }
      if (A && !A.tracePropagationTargets && A.tracingOrigins) {
        this.options.tracePropagationTargets = A.tracingOrigins;
      }
      this._collectWebVitals = DB1.startTrackingWebVitals();
      this._interactionIdToRouteNameMapping = {};
      if (this.options.enableInp) {
        DB1.startTrackingINP(this._interactionIdToRouteNameMapping, this.options.interactionsSampleRate);
      }
      if (this.options.enableLongTask) {
        DB1.startTrackingLongTasks();
      }
      if (this.options._experiments.enableInteractions) {
        DB1.startTrackingInteractions();
      }
      this._latestRoute = {
        name: undefined,
        context: undefined
      };
    }
    setupOnce(A, B) {
      this._getCurrentHub = B;
      let Z = B().getClient();
      let G = Z && Z.getOptions();
      let {
        routingInstrumentation: Y,
        startTransactionOnLocationChange: I,
        startTransactionOnPageLoad: W,
        markBackgroundTransactions: J,
        traceFetch: X,
        traceXHR: F,
        shouldCreateSpanForRequest: V,
        enableHTTPTimings: K,
        _experiments: H
      } = this.options;
      let z = G && G.tracePropagationTargets;
      let D = z || this.options.tracePropagationTargets;
      if (cj.DEBUG_BUILD && this._hasSetTracePropagationTargets && z) {
        zR.logger.warn("[Tracing] The `tracePropagationTargets` option was set in the BrowserTracing integration and top level `Sentry.init`. The top level `Sentry.init` value is being used.");
      }
      Y(C => {
        let w = this._createRouteTransaction(C);
        if (this.options._experiments.onStartRouteTransaction) {
          this.options._experiments.onStartRouteTransaction(w, C, B);
        }
        return w;
      }, W, I);
      if (J) {
        qMQ.registerBackgroundTabDetection();
      }
      if (H.enableInteractions) {
        this._registerInteractionListener();
      }
      if (this.options.enableInp) {
        this._registerInpInteractionListener();
      }
      ap0.instrumentOutgoingRequests({
        traceFetch: X,
        traceXHR: F,
        tracePropagationTargets: D,
        shouldCreateSpanForRequest: V,
        enableHTTPTimings: K
      });
    }
    _createRouteTransaction(A) {
      if (!this._getCurrentHub) {
        if (cj.DEBUG_BUILD) {
          zR.logger.warn(`[Tracing] Did not create ${A.op} transaction because _getCurrentHub is invalid.`);
        }
        return;
      }
      let B = this._getCurrentHub();
      let {
        beforeNavigate: Q,
        idleTimeout: Z,
        finalTimeout: G,
        heartbeatInterval: Y
      } = this.options;
      let I = A.op === "pageload";
      let W;
      if (I) {
        let K = I ? Zp1("sentry-trace") : "";
        let H = I ? Zp1("baggage") : undefined;
        let {
          traceId: z,
          dsc: D,
          parentSpanId: C,
          sampled: w
        } = zR.propagationContextFromHeaders(K, H);
        W = {
          traceId: z,
          parentSpanId: C,
          parentSampled: w,
          ...A,
          metadata: {
            ...A.metadata,
            dynamicSamplingContext: D
          },
          trimEnd: true
        };
      } else {
        W = {
          trimEnd: true,
          ...A
        };
      }
      let J = typeof Q === "function" ? Q(W) : W;
      let X = J === undefined ? {
        ...W,
        sampled: false
      } : J;
      X.metadata = X.name !== W.name ? {
        ...X.metadata,
        source: "custom"
      } : X.metadata;
      this._latestRoute.name = X.name;
      this._latestRoute.context = X;
      if (X.sampled === false) {
        if (cj.DEBUG_BUILD) {
          zR.logger.log(`[Tracing] Will not send ${X.op} transaction because of beforeNavigate.`);
        }
      }
      if (cj.DEBUG_BUILD) {
        zR.logger.log(`[Tracing] Starting ${X.op} transaction on scope`);
      }
      let {
        location: F
      } = Rf.WINDOW;
      let V = X$.startIdleTransaction(B, X, Z, G, true, {
        location: F
      }, Y, I);
      if (I) {
        if (Rf.WINDOW.document) {
          Rf.WINDOW.document.addEventListener("readystatechange", () => {
            if (["interactive", "complete"].includes(Rf.WINDOW.document.readyState)) {
              V.sendAutoFinishSignal();
            }
          });
          if (["interactive", "complete"].includes(Rf.WINDOW.document.readyState)) {
            V.sendAutoFinishSignal();
          }
        }
      }
      V.registerBeforeFinishCallback(K => {
        this._collectWebVitals();
        DB1.addPerformanceEntries(K);
      });
      return V;
    }
    _registerInteractionListener() {
      let A;
      let B = () => {
        let {
          idleTimeout: Q,
          finalTimeout: Z,
          heartbeatInterval: G
        } = this.options;
        let Y = "ui.action.click";
        let I = X$.getActiveTransaction();
        if (I && I.op && ["navigation", "pageload"].includes(I.op)) {
          if (cj.DEBUG_BUILD) {
            zR.logger.warn("[Tracing] Did not create ui.action.click transaction because a pageload or navigation transaction is in progress.");
          }
          return;
        }
        if (A) {
          A.setFinishReason("interactionInterrupted");
          A.end();
          A = undefined;
        }
        if (!this._getCurrentHub) {
          if (cj.DEBUG_BUILD) {
            zR.logger.warn("[Tracing] Did not create ui.action.click transaction because _getCurrentHub is invalid.");
          }
          return;
        }
        if (!this._latestRoute.name) {
          if (cj.DEBUG_BUILD) {
            zR.logger.warn("[Tracing] Did not create ui.action.click transaction because _latestRouteName is missing.");
          }
          return;
        }
        let W = this._getCurrentHub();
        let {
          location: J
        } = Rf.WINDOW;
        let X = {
          name: this._latestRoute.name,
          op: "ui.action.click",
          trimEnd: true,
          data: {
            [X$.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: this._latestRoute.context ? MMQ(this._latestRoute.context) : "url"
          }
        };
        A = X$.startIdleTransaction(W, X, Q, Z, true, {
          location: J
        }, G);
      };
      ["click"].forEach(Q => {
        if (Rf.WINDOW.document) {
          addEventListener(Q, B, {
            once: false,
            capture: true
          });
        }
      });
    }
    _registerInpInteractionListener() {
      let A = ({
        entries: B
      }) => {
        let Q = X$.getClient();
        let Z = Q !== undefined && Q.getIntegrationByName !== undefined ? Q.getIntegrationByName("Replay") : undefined;
        let G = Z !== undefined ? Z.getReplayId() : undefined;
        let Y = X$.getActiveTransaction();
        let I = X$.getCurrentScope();
        let W = I !== undefined ? I.getUser() : undefined;
        B.forEach(J => {
          if (OMQ(J)) {
            let X = J.interactionId;
            if (X === undefined) {
              return;
            }
            let F = this._interactionIdToRouteNameMapping[X];
            let V = J.duration;
            let K = J.startTime;
            let H = Object.keys(this._interactionIdToRouteNameMapping);
            let z = H.length > 0 ? H.reduce((D, C) => {
              if (this._interactionIdToRouteNameMapping[D].duration < this._interactionIdToRouteNameMapping[C].duration) {
                return D;
              } else {
                return C;
              }
            }) : undefined;
            if (J.entryType === "first-input") {
              if (H.map(C => this._interactionIdToRouteNameMapping[C]).some(C => {
                return C.duration === V && C.startTime === K;
              })) {
                return;
              }
            }
            if (!X) {
              return;
            }
            if (F) {
              F.duration = Math.max(F.duration, V);
            } else if (H.length < np0 || z === undefined || V > this._interactionIdToRouteNameMapping[z].duration) {
              let D = this._latestRoute.name;
              let C = this._latestRoute.context;
              if (D && C) {
                if (z && Object.keys(this._interactionIdToRouteNameMapping).length >= np0) {
                  delete this._interactionIdToRouteNameMapping[z];
                }
                this._interactionIdToRouteNameMapping[X] = {
                  routeName: D,
                  duration: V,
                  parentContext: C,
                  user: W,
                  activeTransaction: Y,
                  replayId: G,
                  startTime: K
                };
              }
            }
          }
        });
      };
      ip0.addPerformanceInstrumentationHandler("event", A);
      ip0.addPerformanceInstrumentationHandler("first-input", A);
    }
  }
  function Zp1(A) {
    let B = zR.getDomElement(`meta[name=${A}]`);
    if (B) {
      return B.getAttribute("content");
    } else {
      return undefined;
    }
  }
  function MMQ(A) {
    let B = A.attributes && A.attributes[X$.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE];
    let Q = A.data && A.data[X$.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE];
    let Z = A.metadata && A.metadata.source;
    return B || Q || Z;
  }
  function OMQ(A) {
    return "duration" in A;
  }
  op0.BROWSER_TRACING_INTEGRATION_ID = sp0;
  op0.BrowserTracing = rp0;
  op0.getMetaContent = Zp1;
}