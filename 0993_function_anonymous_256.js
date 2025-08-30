bp0 => {
  Object.defineProperty(bp0, "__esModule", {
    value: true
  });
  var sq = j9();
  var Of = EA();
  function BMQ(A, B, Q, Z, G = "auto.http.browser") {
    if (!sq.hasTracingEnabled() || !A.fetchData) {
      return;
    }
    let Y = B(A.fetchData.url);
    if (A.endTimestamp && Y) {
      let H = A.fetchData.__span;
      if (!H) {
        return;
      }
      let z = Z[H];
      if (z) {
        ZMQ(z, A);
        delete Z[H];
      }
      return;
    }
    let I = sq.getCurrentScope();
    let W = sq.getClient();
    let {
      method: J,
      url: X
    } = A.fetchData;
    let F = QMQ(X);
    let V = F ? Of.parseUrl(F).host : undefined;
    let K = Y ? sq.startInactiveSpan({
      name: `${J} ${X}`,
      onlyIfParent: true,
      attributes: {
        url: X,
        type: "fetch",
        "http.method": J,
        "http.url": F,
        "server.address": V,
        [sq.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: G
      },
      op: "http.client"
    }) : undefined;
    if (K) {
      A.fetchData.__span = K.spanContext().spanId;
      Z[K.spanContext().spanId] = K;
    }
    if (Q(A.fetchData.url) && W) {
      let H = A.args[0];
      A.args[1] = A.args[1] || {};
      let z = A.args[1];
      z.headers = vp0(H, W, I, z, K);
    }
    return K;
  }
  function vp0(A, B, Q, Z, G) {
    let Y = G || Q.getSpan();
    let I = sq.getIsolationScope();
    let {
      traceId: W,
      spanId: J,
      sampled: X,
      dsc: F
    } = {
      ...I.getPropagationContext(),
      ...Q.getPropagationContext()
    };
    let V = Y ? sq.spanToTraceHeader(Y) : Of.generateSentryTraceHeader(W, J, X);
    let K = Of.dynamicSamplingContextToSentryBaggageHeader(F || (Y ? sq.getDynamicSamplingContextFromSpan(Y) : sq.getDynamicSamplingContextFromClient(W, B, Q)));
    let H = Z.headers || (typeof Request !== "undefined" && Of.isInstanceOf(A, Request) ? A.headers : undefined);
    if (!H) {
      return {
        "sentry-trace": V,
        baggage: K
      };
    } else if (typeof Headers !== "undefined" && Of.isInstanceOf(H, Headers)) {
      let z = new Headers(H);
      z.append("sentry-trace", V);
      if (K) {
        z.append(Of.BAGGAGE_HEADER_NAME, K);
      }
      return z;
    } else if (Array.isArray(H)) {
      let z = [...H, ["sentry-trace", V]];
      if (K) {
        z.push([Of.BAGGAGE_HEADER_NAME, K]);
      }
      return z;
    } else {
      let z = "baggage" in H ? H.baggage : undefined;
      let D = [];
      if (Array.isArray(z)) {
        D.push(...z);
      } else if (z) {
        D.push(z);
      }
      if (K) {
        D.push(K);
      }
      return {
        ...H,
        "sentry-trace": V,
        baggage: D.length > 0 ? D.join(",") : undefined
      };
    }
  }
  function QMQ(A) {
    try {
      return new URL(A).href;
    } catch (B) {
      return;
    }
  }
  function ZMQ(A, B) {
    if (B.response) {
      sq.setHttpStatus(A, B.response.status);
      let Q = B.response && B.response.headers && B.response.headers.get("content-length");
      if (Q) {
        let Z = parseInt(Q);
        if (Z > 0) {
          A.setAttribute("http.response_content_length", Z);
        }
      }
    } else if (B.error) {
      A.setStatus("internal_error");
    }
    A.end();
  }
  bp0.addTracingHeadersToFetchRequest = vp0;
  bp0.instrumentFetchRequest = BMQ;
}