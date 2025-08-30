Yi0 => {
  Object.defineProperty(Yi0, "__esModule", {
    value: true
  });
  var iG = j9();
  var AC = EA();
  var lj = EK();
  var SMQ = il1();
  var ep0 = sl();
  var CB1 = Ap1();
  var Bi0 = vV1();
  var Bz = eH();
  var Qi0 = "BrowserTracing";
  var jMQ = {
    ...iG.TRACING_DEFAULTS,
    instrumentNavigation: true,
    instrumentPageLoad: true,
    markBackgroundSpan: true,
    enableLongTask: true,
    enableInp: false,
    interactionsSampleRate: 1,
    _experiments: {},
    ...Bi0.defaultRequestInstrumentationOptions
  };
  var yMQ = (A = {}) => {
    let B = lj.DEBUG_BUILD ? !!A.tracePropagationTargets || !!A.tracingOrigins : false;
    iG.addTracingExtensions();
    if (!A.tracePropagationTargets && A.tracingOrigins) {
      A.tracePropagationTargets = A.tracingOrigins;
    }
    let Q = {
      ...jMQ,
      ...A
    };
    let Z = CB1.startTrackingWebVitals();
    let G = {};
    if (Q.enableInp) {
      CB1.startTrackingINP(G, Q.interactionsSampleRate);
    }
    if (Q.enableLongTask) {
      CB1.startTrackingLongTasks();
    }
    if (Q._experiments.enableInteractions) {
      CB1.startTrackingInteractions();
    }
    let Y = {
      name: undefined,
      context: undefined
    };
    function I(W) {
      let J = iG.getCurrentHub();
      let {
        beforeStartSpan: X,
        idleTimeout: F,
        finalTimeout: V,
        heartbeatInterval: K
      } = Q;
      let H = W.op === "pageload";
      let z;
      if (H) {
        let L = H ? Gp1("sentry-trace") : "";
        let N = H ? Gp1("baggage") : undefined;
        let {
          traceId: T,
          dsc: M,
          parentSpanId: P,
          sampled: _
        } = AC.propagationContextFromHeaders(L, N);
        z = {
          traceId: T,
          parentSpanId: P,
          parentSampled: _,
          ...W,
          metadata: {
            ...W.metadata,
            dynamicSamplingContext: M
          },
          trimEnd: true
        };
      } else {
        z = {
          trimEnd: true,
          ...W
        };
      }
      let D = X ? X(z) : z;
      D.metadata = D.name !== z.name ? {
        ...D.metadata,
        source: "custom"
      } : D.metadata;
      Y.name = D.name;
      Y.context = D;
      if (D.sampled === false) {
        if (lj.DEBUG_BUILD) {
          AC.logger.log(`[Tracing] Will not send ${D.op} transaction because of beforeNavigate.`);
        }
      }
      if (lj.DEBUG_BUILD) {
        AC.logger.log(`[Tracing] Starting ${D.op} transaction on scope`);
      }
      let {
        location: C
      } = Bz.WINDOW;
      let w = iG.startIdleTransaction(J, D, F, V, true, {
        location: C
      }, K, H);
      if (H && Bz.WINDOW.document) {
        Bz.WINDOW.document.addEventListener("readystatechange", () => {
          if (["interactive", "complete"].includes(Bz.WINDOW.document.readyState)) {
            w.sendAutoFinishSignal();
          }
        });
        if (["interactive", "complete"].includes(Bz.WINDOW.document.readyState)) {
          w.sendAutoFinishSignal();
        }
      }
      w.registerBeforeFinishCallback(L => {
        Z();
        CB1.addPerformanceEntries(L);
      });
      return w;
    }
    return {
      name: Qi0,
      setupOnce: () => {},
      afterAllSetup(W) {
        let J = W.getOptions();
        let {
          markBackgroundSpan: X,
          traceFetch: F,
          traceXHR: V,
          shouldCreateSpanForRequest: K,
          enableHTTPTimings: H,
          _experiments: z
        } = Q;
        let D = J && J.tracePropagationTargets;
        let C = D || Q.tracePropagationTargets;
        if (lj.DEBUG_BUILD && B && D) {
          AC.logger.warn("[Tracing] The `tracePropagationTargets` option was set in the BrowserTracing integration and top level `Sentry.init`. The top level `Sentry.init` value is being used.");
        }
        let w;
        let L = Bz.WINDOW.location && Bz.WINDOW.location.href;
        if (W.on) {
          W.on("startNavigationSpan", N => {
            if (w) {
              if (lj.DEBUG_BUILD) {
                AC.logger.log(`[Tracing] Finishing current transaction with op: ${iG.spanToJSON(w).op}`);
              }
              w.end();
            }
            w = I({
              op: "navigation",
              ...N
            });
          });
          W.on("startPageLoadSpan", N => {
            if (w) {
              if (lj.DEBUG_BUILD) {
                AC.logger.log(`[Tracing] Finishing current transaction with op: ${iG.spanToJSON(w).op}`);
              }
              w.end();
            }
            w = I({
              op: "pageload",
              ...N
            });
          });
        }
        if (Q.instrumentPageLoad && W.emit && Bz.WINDOW.location) {
          let N = {
            name: Bz.WINDOW.location.pathname,
            startTimestamp: AC.browserPerformanceTimeOrigin ? AC.browserPerformanceTimeOrigin / 1000 : undefined,
            origin: "auto.pageload.browser",
            attributes: {
              [iG.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: "url"
            }
          };
          Zi0(W, N);
        }
        if (Q.instrumentNavigation && W.emit && Bz.WINDOW.location) {
          AC.addHistoryInstrumentationHandler(({
            to: N,
            from: T
          }) => {
            if (T === undefined && L && L.indexOf(N) !== -1) {
              L = undefined;
              return;
            }
            if (T !== N) {
              L = undefined;
              let M = {
                name: Bz.WINDOW.location.pathname,
                origin: "auto.navigation.browser",
                attributes: {
                  [iG.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: "url"
                }
              };
              Gi0(W, M);
            }
          });
        }
        if (X) {
          SMQ.registerBackgroundTabDetection();
        }
        if (z.enableInteractions) {
          kMQ(Q, Y);
        }
        if (Q.enableInp) {
          xMQ(G, Y);
        }
        Bi0.instrumentOutgoingRequests({
          traceFetch: F,
          traceXHR: V,
          tracePropagationTargets: C,
          shouldCreateSpanForRequest: K,
          enableHTTPTimings: H
        });
      },
      options: Q
    };
  };
  function Zi0(A, B) {
    if (!A.emit) {
      return;
    }
    A.emit("startPageLoadSpan", B);
    let Q = iG.getActiveSpan();
    if ((Q && iG.spanToJSON(Q).op) === "pageload") {
      return Q;
    } else {
      return undefined;
    }
  }
  function Gi0(A, B) {
    if (!A.emit) {
      return;
    }
    A.emit("startNavigationSpan", B);
    let Q = iG.getActiveSpan();
    if ((Q && iG.spanToJSON(Q).op) === "navigation") {
      return Q;
    } else {
      return undefined;
    }
  }
  function Gp1(A) {
    let B = AC.getDomElement(`meta[name=${A}]`);
    if (B) {
      return B.getAttribute("content");
    } else {
      return undefined;
    }
  }
  function kMQ(A, B) {
    let Q;
    let Z = () => {
      let {
        idleTimeout: G,
        finalTimeout: Y,
        heartbeatInterval: I
      } = A;
      let W = "ui.action.click";
      let J = iG.getActiveTransaction();
      if (J && J.op && ["navigation", "pageload"].includes(J.op)) {
        if (lj.DEBUG_BUILD) {
          AC.logger.warn("[Tracing] Did not create ui.action.click transaction because a pageload or navigation transaction is in progress.");
        }
        return;
      }
      if (Q) {
        Q.setFinishReason("interactionInterrupted");
        Q.end();
        Q = undefined;
      }
      if (!B.name) {
        if (lj.DEBUG_BUILD) {
          AC.logger.warn("[Tracing] Did not create ui.action.click transaction because _latestRouteName is missing.");
        }
        return;
      }
      let {
        location: X
      } = Bz.WINDOW;
      let F = {
        name: B.name,
        op: "ui.action.click",
        trimEnd: true,
        data: {
          [iG.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: B.context ? vMQ(B.context) : "url"
        }
      };
      Q = iG.startIdleTransaction(iG.getCurrentHub(), F, G, Y, true, {
        location: X
      }, I);
    };
    ["click"].forEach(G => {
      if (Bz.WINDOW.document) {
        addEventListener(G, Z, {
          once: false,
          capture: true
        });
      }
    });
  }
  function _MQ(A) {
    return "duration" in A;
  }
  var Ai0 = 10;
  function xMQ(A, B) {
    let Q = ({
      entries: Z
    }) => {
      let G = iG.getClient();
      let Y = G !== undefined && G.getIntegrationByName !== undefined ? G.getIntegrationByName("Replay") : undefined;
      let I = Y !== undefined ? Y.getReplayId() : undefined;
      let W = iG.getActiveTransaction();
      let J = iG.getCurrentScope();
      let X = J !== undefined ? J.getUser() : undefined;
      Z.forEach(F => {
        if (_MQ(F)) {
          let V = F.interactionId;
          if (V === undefined) {
            return;
          }
          let K = A[V];
          let H = F.duration;
          let z = F.startTime;
          let D = Object.keys(A);
          let C = D.length > 0 ? D.reduce((w, L) => {
            if (A[w].duration < A[L].duration) {
              return w;
            } else {
              return L;
            }
          }) : undefined;
          if (F.entryType === "first-input") {
            if (D.map(L => A[L]).some(L => {
              return L.duration === H && L.startTime === z;
            })) {
              return;
            }
          }
          if (!V) {
            return;
          }
          if (K) {
            K.duration = Math.max(K.duration, H);
          } else if (D.length < Ai0 || C === undefined || H > A[C].duration) {
            let {
              name: w,
              context: L
            } = B;
            if (w && L) {
              if (C && Object.keys(A).length >= Ai0) {
                delete A[C];
              }
              A[V] = {
                routeName: w,
                duration: H,
                parentContext: L,
                user: X,
                activeTransaction: W,
                replayId: I,
                startTime: z
              };
            }
          }
        }
      });
    };
    ep0.addPerformanceInstrumentationHandler("event", Q);
    ep0.addPerformanceInstrumentationHandler("first-input", Q);
  }
  function vMQ(A) {
    let B = A.attributes && A.attributes[iG.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE];
    let Q = A.data && A.data[iG.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE];
    let Z = A.metadata && A.metadata.source;
    return B || Q || Z;
  }
  Yi0.BROWSER_TRACING_INTEGRATION_ID = Qi0;
  Yi0.browserTracingIntegration = yMQ;
  Yi0.getMetaContent = Gp1;
  Yi0.startBrowserTracingNavigationSpan = Gi0;
  Yi0.startBrowserTracingPageLoadSpan = Zi0;
}