class wK {
    static __initStatic() {
      this.id = "Undici";
    }
    __init() {
      this.name = wK.id;
    }
    __init2() {
      this._createSpanUrlMap = new yf.LRUMap(100);
    }
    __init3() {
      this._headersUrlMap = new yf.LRUMap(100);
    }
    constructor(A = {}) {
      wK.prototype.__init.call(this);
      wK.prototype.__init2.call(this);
      wK.prototype.__init3.call(this);
      wK.prototype.__init4.call(this);
      wK.prototype.__init5.call(this);
      wK.prototype.__init6.call(this);
      this._options = {
        breadcrumbs: A.breadcrumbs === undefined ? true : A.breadcrumbs,
        tracing: A.tracing,
        shouldCreateSpanForRequest: A.shouldCreateSpanForRequest
      };
    }
    setupOnce(A) {
      if (SPQ.NODE_VERSION.major < 16) {
        return;
      }
      let B;
      try {
        B = X1("diagnostics_channel");
      } catch (Q) {}
      if (!B || !B.subscribe) {
        return;
      }
      B.subscribe(sn0.ChannelName.RequestCreate, this._onRequestCreate);
      B.subscribe(sn0.ChannelName.RequestEnd, this._onRequestEnd);
      B.subscribe(sn0.ChannelName.RequestError, this._onRequestError);
    }
    _shouldCreateSpan(A) {
      if (this._options.tracing === false || this._options.tracing === undefined && !iY.hasTracingEnabled()) {
        return false;
      }
      if (this._options.shouldCreateSpanForRequest === undefined) {
        return true;
      }
      let B = this._createSpanUrlMap.get(A);
      if (B !== undefined) {
        return B;
      }
      let Q = this._options.shouldCreateSpanForRequest(A);
      this._createSpanUrlMap.set(A, Q);
      return Q;
    }
    __init4() {
      this._onRequestCreate = A => {
        if (!BK1([iY.getClient, "call", F => F(), "optionalAccess", F => F.getIntegration, "call", F => F(wK)])) {
          return;
        }
        let {
          request: B
        } = A;
        let Q = B.origin ? B.origin.toString() + B.path : B.path;
        let Z = iY.getClient();
        if (!Z) {
          return;
        }
        if (iY.isSentryRequestUrl(Q, Z) || B.__sentry_span__ !== undefined) {
          return;
        }
        let G = Z.getOptions();
        let Y = iY.getCurrentScope();
        let I = iY.getIsolationScope();
        let W = iY.getActiveSpan();
        let J = this._shouldCreateSpan(Q) ? _PQ(W, B, Q) : undefined;
        if (J) {
          B.__sentry_span__ = J;
        }
        if ((F => {
          if (G.tracePropagationTargets === undefined) {
            return true;
          }
          let V = this._headersUrlMap.get(F);
          if (V !== undefined) {
            return V;
          }
          let K = yf.stringMatchesSomePattern(F, G.tracePropagationTargets);
          this._headersUrlMap.set(F, K);
          return K;
        })(Q)) {
          let {
            traceId: F,
            spanId: V,
            sampled: K,
            dsc: H
          } = {
            ...I.getPropagationContext(),
            ...Y.getPropagationContext()
          };
          let z = J ? iY.spanToTraceHeader(J) : yf.generateSentryTraceHeader(F, V, K);
          let D = yf.dynamicSamplingContextToSentryBaggageHeader(H || (J ? iY.getDynamicSamplingContextFromSpan(J) : iY.getDynamicSamplingContextFromClient(F, Z, Y)));
          kPQ(B, z, D);
        }
      };
    }
    __init5() {
      this._onRequestEnd = A => {
        if (!BK1([iY.getClient, "call", Y => Y(), "optionalAccess", Y => Y.getIntegration, "call", Y => Y(wK)])) {
          return;
        }
        let {
          request: B,
          response: Q
        } = A;
        let Z = B.origin ? B.origin.toString() + B.path : B.path;
        if (iY.isSentryRequestUrl(Z, iY.getClient())) {
          return;
        }
        let G = B.__sentry_span__;
        if (G) {
          iY.setHttpStatus(G, Q.statusCode);
          G.end();
        }
        if (this._options.breadcrumbs) {
          iY.addBreadcrumb({
            category: "http",
            data: {
              method: B.method,
              status_code: Q.statusCode,
              url: Z
            },
            type: "http"
          }, {
            event: "response",
            request: B,
            response: Q
          });
        }
      };
    }
    __init6() {
      this._onRequestError = A => {
        if (!BK1([iY.getClient, "call", G => G(), "optionalAccess", G => G.getIntegration, "call", G => G(wK)])) {
          return;
        }
        let {
          request: B
        } = A;
        let Q = B.origin ? B.origin.toString() + B.path : B.path;
        if (iY.isSentryRequestUrl(Q, iY.getClient())) {
          return;
        }
        let Z = B.__sentry_span__;
        if (Z) {
          Z.setStatus("internal_error");
          Z.end();
        }
        if (this._options.breadcrumbs) {
          iY.addBreadcrumb({
            category: "http",
            data: {
              method: B.method,
              url: Q
            },
            level: "error",
            type: "http"
          }, {
            event: "error",
            request: B
          });
        }
      };
    }
  }