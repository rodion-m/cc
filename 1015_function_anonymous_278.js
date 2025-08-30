Cn0 => {
  var {
    _optionalChain: ol
  } = EA();
  Object.defineProperty(Cn0, "__esModule", {
    value: true
  });
  var uX = j9();
  var Qz = EA();
  var Dp1 = wB1();
  var $TQ = Tf();
  var qB1 = Kn0();
  var wTQ = (A = {}) => {
    let {
      breadcrumbs: B,
      tracing: Q,
      shouldCreateSpanForRequest: Z
    } = A;
    let G = {
      breadcrumbs: B,
      tracing: Q === false ? false : Qz.dropUndefinedKeys({
        enableIfHasTracingEnabled: Q === true ? undefined : true,
        shouldCreateSpanForRequest: Z
      })
    };
    return new jf(G);
  };
  var qTQ = uX.defineIntegration(wTQ);
  class jf {
    static __initStatic() {
      this.id = "Http";
    }
    __init() {
      this.name = jf.id;
    }
    constructor(A = {}) {
      jf.prototype.__init.call(this);
      this._breadcrumbs = typeof A.breadcrumbs === "undefined" ? true : A.breadcrumbs;
      this._tracing = !A.tracing ? undefined : A.tracing === true ? {} : A.tracing;
    }
    setupOnce(A, B) {
      let Q = ol([B, "call", J => J(), "access", J => J.getClient, "call", J => J(), "optionalAccess", J => J.getOptions, "call", J => J()]);
      let Z = zn0(this._tracing, Q);
      if (!this._breadcrumbs && !Z) {
        return;
      }
      if (Q && Q.instrumenter !== "sentry") {
        if (Dp1.DEBUG_BUILD) {
          Qz.logger.log("HTTP Integration is skipped because of instrumenter configuration.");
        }
        return;
      }
      let G = Dn0(Z, this._tracing, Q);
      let Y = ol([Q, "optionalAccess", J => J.tracePropagationTargets]) || ol([this, "access", J => J._tracing, "optionalAccess", J => J.tracePropagationTargets]);
      let I = X1("http");
      let W = Hn0(I, this._breadcrumbs, G, Y);
      Qz.fill(I, "get", W);
      Qz.fill(I, "request", W);
      if ($TQ.NODE_VERSION.major > 8) {
        let J = X1("https");
        let X = Hn0(J, this._breadcrumbs, G, Y);
        Qz.fill(J, "get", X);
        Qz.fill(J, "request", X);
      }
    }
  }
  jf.__initStatic();
  function Hn0(A, B, Q, Z) {
    let G = new Qz.LRUMap(100);
    let Y = new Qz.LRUMap(100);
    let I = X => {
      if (Q === undefined) {
        return true;
      }
      let F = G.get(X);
      if (F !== undefined) {
        return F;
      }
      let V = Q(X);
      G.set(X, V);
      return V;
    };
    let W = X => {
      if (Z === undefined) {
        return true;
      }
      let F = Y.get(X);
      if (F !== undefined) {
        return F;
      }
      let V = Qz.stringMatchesSomePattern(X, Z);
      Y.set(X, V);
      return V;
    };
    function J(X, F, V, K) {
      if (!uX.getCurrentHub().getIntegration(jf)) {
        return;
      }
      uX.addBreadcrumb({
        category: "http",
        data: {
          status_code: K && K.statusCode,
          ...F
        },
        type: "http"
      }, {
        event: X,
        request: V,
        response: K
      });
    }
    return function X(F) {
      return function V(...K) {
        let H = qB1.normalizeRequestArgs(A, K);
        let z = H[0];
        let D = qB1.extractRawUrl(z);
        let C = qB1.extractUrl(z);
        let w = uX.getClient();
        if (uX.isSentryRequestUrl(C, w)) {
          return F.apply(A, H);
        }
        let L = uX.getCurrentScope();
        let N = uX.getIsolationScope();
        let T = uX.getActiveSpan();
        let M = LTQ(C, z);
        let P = I(D) ? ol([T, "optionalAccess", _ => _.startChild, "call", _ => _({
          op: "http.client",
          origin: "auto.http.node.http",
          description: `${M["http.method"]} ${M.url}`,
          data: M
        })]) : undefined;
        if (w && W(D)) {
          let {
            traceId: _,
            spanId: b,
            sampled: j,
            dsc: l
          } = {
            ...N.getPropagationContext(),
            ...L.getPropagationContext()
          };
          let u = P ? uX.spanToTraceHeader(P) : Qz.generateSentryTraceHeader(_, b, j);
          let o = Qz.dynamicSamplingContextToSentryBaggageHeader(l || (P ? uX.getDynamicSamplingContextFromSpan(P) : uX.getDynamicSamplingContextFromClient(_, w, L)));
          NTQ(z, C, u, o);
        } else if (Dp1.DEBUG_BUILD) {
          Qz.logger.log(`[Tracing] Not adding sentry-trace header to outgoing request (${C}) due to mismatching tracePropagationTargets option.`);
        }
        return F.apply(A, H).once("response", function (_) {
          let b = this;
          if (B) {
            J("response", M, b, _);
          }
          if (P) {
            if (_.statusCode) {
              uX.setHttpStatus(P, _.statusCode);
            }
            P.updateName(qB1.cleanSpanDescription(uX.spanToJSON(P).description || "", z, b) || "");
            P.end();
          }
        }).once("error", function () {
          let _ = this;
          if (B) {
            J("error", M, _);
          }
          if (P) {
            uX.setHttpStatus(P, 500);
            P.updateName(qB1.cleanSpanDescription(uX.spanToJSON(P).description || "", z, _) || "");
            P.end();
          }
        });
      };
    };
  }
  function NTQ(A, B, Q, Z) {
    if ((A.headers || {})["sentry-trace"]) {
      return;
    }
    if (Dp1.DEBUG_BUILD) {
      Qz.logger.log(`[Tracing] Adding sentry-trace header ${Q} to outgoing request to "${B}": `);
    }
    A.headers = {
      ...A.headers,
      "sentry-trace": Q,
      ...(Z && Z.length > 0 && {
        baggage: MTQ(A, Z)
      })
    };
  }
  function LTQ(A, B) {
    let Q = B.method || "GET";
    let Z = {
      url: A,
      "http.method": Q
    };
    if (B.hash) {
      Z["http.fragment"] = B.hash.substring(1);
    }
    if (B.search) {
      Z["http.query"] = B.search.substring(1);
    }
    return Z;
  }
  function MTQ(A, B) {
    if (!A.headers || !A.headers.baggage) {
      return B;
    } else if (!B) {
      return A.headers.baggage;
    } else if (Array.isArray(A.headers.baggage)) {
      return [...A.headers.baggage, B];
    }
    return [A.headers.baggage, B];
  }
  function zn0(A, B) {
    if (A === undefined) {
      return false;
    } else if (A.enableIfHasTracingEnabled) {
      return uX.hasTracingEnabled(B);
    } else {
      return true;
    }
  }
  function Dn0(A, B, Q) {
    if (A) {
      return ol([B, "optionalAccess", G => G.shouldCreateSpanForRequest]) || ol([Q, "optionalAccess", G => G.shouldCreateSpanForRequest]);
    } else {
      return () => false;
    }
  }
  Cn0.Http = jf;
  Cn0._getShouldCreateSpanForRequest = Dn0;
  Cn0._shouldCreateSpans = zn0;
  Cn0.httpIntegration = qTQ;
}