dp0 => {
  Object.defineProperty(dp0, "__esModule", {
    value: true
  });
  var W$ = j9();
  var J$ = EA();
  var IMQ = Bp1();
  var WMQ = sl();
  var JMQ = eH();
  var xV1 = ["localhost", /^\/(?!\/)/];
  var Qp1 = {
    traceFetch: true,
    traceXHR: true,
    enableHTTPTimings: true,
    tracingOrigins: xV1,
    tracePropagationTargets: xV1
  };
  function XMQ(A) {
    let {
      traceFetch: B,
      traceXHR: Q,
      tracePropagationTargets: Z,
      tracingOrigins: G,
      shouldCreateSpanForRequest: Y,
      enableHTTPTimings: I
    } = {
      traceFetch: Qp1.traceFetch,
      traceXHR: Qp1.traceXHR,
      ...A
    };
    let W = typeof Y === "function" ? Y : F => true;
    let J = F => gp0(F, Z || G);
    let X = {};
    if (B) {
      J$.addFetchInstrumentationHandler(F => {
        let V = IMQ.instrumentFetchRequest(F, W, J, X);
        if (V) {
          let K = mp0(F.fetchData.url);
          let H = K ? J$.parseUrl(K).host : undefined;
          V.setAttributes({
            "http.url": K,
            "server.address": H
          });
        }
        if (I && V) {
          fp0(V);
        }
      });
    }
    if (Q) {
      J$.addXhrInstrumentationHandler(F => {
        let V = up0(F, W, J, X);
        if (I && V) {
          fp0(V);
        }
      });
    }
  }
  function FMQ(A) {
    return A.entryType === "resource" && "initiatorType" in A && typeof A.nextHopProtocol === "string" && (A.initiatorType === "fetch" || A.initiatorType === "xmlhttprequest");
  }
  function fp0(A) {
    let {
      url: B
    } = W$.spanToJSON(A).data || {};
    if (!B || typeof B !== "string") {
      return;
    }
    let Q = WMQ.addPerformanceInstrumentationHandler("resource", ({
      entries: Z
    }) => {
      Z.forEach(G => {
        if (FMQ(G) && G.name.endsWith(B)) {
          VMQ(G).forEach(I => A.setAttribute(...I));
          setTimeout(Q);
        }
      });
    });
  }
  function hp0(A) {
    let B = "unknown";
    let Q = "unknown";
    let Z = "";
    for (let G of A) {
      if (G === "/") {
        [B, Q] = A.split("/");
        break;
      }
      if (!isNaN(Number(G))) {
        B = Z === "h" ? "http" : Z;
        Q = A.split(Z)[1];
        break;
      }
      Z += G;
    }
    if (Z === A) {
      B = Z;
    }
    return {
      name: B,
      version: Q
    };
  }
  function rq(A = 0) {
    return ((J$.browserPerformanceTimeOrigin || performance.timeOrigin) + A) / 1000;
  }
  function VMQ(A) {
    let {
      name: B,
      version: Q
    } = hp0(A.nextHopProtocol);
    let Z = [];
    Z.push(["network.protocol.version", Q], ["network.protocol.name", B]);
    if (!J$.browserPerformanceTimeOrigin) {
      return Z;
    }
    return [...Z, ["http.request.redirect_start", rq(A.redirectStart)], ["http.request.fetch_start", rq(A.fetchStart)], ["http.request.domain_lookup_start", rq(A.domainLookupStart)], ["http.request.domain_lookup_end", rq(A.domainLookupEnd)], ["http.request.connect_start", rq(A.connectStart)], ["http.request.secure_connection_start", rq(A.secureConnectionStart)], ["http.request.connection_end", rq(A.connectEnd)], ["http.request.request_start", rq(A.requestStart)], ["http.request.response_start", rq(A.responseStart)], ["http.request.response_end", rq(A.responseEnd)]];
  }
  function gp0(A, B) {
    return J$.stringMatchesSomePattern(A, B || xV1);
  }
  function up0(A, B, Q, Z) {
    let G = A.xhr;
    let Y = G && G[J$.SENTRY_XHR_DATA_KEY];
    if (!W$.hasTracingEnabled() || !G || G.__sentry_own_request__ || !Y) {
      return;
    }
    let I = B(Y.url);
    if (A.endTimestamp && I) {
      let H = G.__sentry_xhr_span_id__;
      if (!H) {
        return;
      }
      let z = Z[H];
      if (z && Y.status_code !== undefined) {
        W$.setHttpStatus(z, Y.status_code);
        z.end();
        delete Z[H];
      }
      return;
    }
    let W = W$.getCurrentScope();
    let J = W$.getIsolationScope();
    let X = mp0(Y.url);
    let F = X ? J$.parseUrl(X).host : undefined;
    let V = I ? W$.startInactiveSpan({
      name: `${Y.method} ${Y.url}`,
      onlyIfParent: true,
      attributes: {
        type: "xhr",
        "http.method": Y.method,
        "http.url": X,
        url: Y.url,
        "server.address": F,
        [W$.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.http.browser"
      },
      op: "http.client"
    }) : undefined;
    if (V) {
      G.__sentry_xhr_span_id__ = V.spanContext().spanId;
      Z[G.__sentry_xhr_span_id__] = V;
    }
    let K = W$.getClient();
    if (G.setRequestHeader && Q(Y.url) && K) {
      let {
        traceId: H,
        spanId: z,
        sampled: D,
        dsc: C
      } = {
        ...J.getPropagationContext(),
        ...W.getPropagationContext()
      };
      let w = V ? W$.spanToTraceHeader(V) : J$.generateSentryTraceHeader(H, z, D);
      let L = J$.dynamicSamplingContextToSentryBaggageHeader(C || (V ? W$.getDynamicSamplingContextFromSpan(V) : W$.getDynamicSamplingContextFromClient(H, K, W)));
      KMQ(G, w, L);
    }
    return V;
  }
  function KMQ(A, B, Q) {
    try {
      A.setRequestHeader("sentry-trace", B);
      if (Q) {
        A.setRequestHeader(J$.BAGGAGE_HEADER_NAME, Q);
      }
    } catch (Z) {}
  }
  function mp0(A) {
    try {
      return new URL(A, JMQ.WINDOW.location.origin).href;
    } catch (B) {
      return;
    }
  }
  dp0.DEFAULT_TRACE_PROPAGATION_TARGETS = xV1;
  dp0.defaultRequestInstrumentationOptions = Qp1;
  dp0.extractNetworkProtocol = hp0;
  dp0.instrumentOutgoingRequests = XMQ;
  dp0.shouldAttachHeaders = gp0;
  dp0.xhrCallback = up0;
}