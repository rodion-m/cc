_m0 => {
  Object.defineProperty(_m0, "__esModule", {
    value: true
  });
  var r21 = EA();
  var LHQ = pY();
  var gj = lq();
  var aF1 = DK();
  iF1();
  vl();
  var MHQ = Cf();
  var bl = eD();
  var Jl1 = Wl1();
  var Pm0 = nF1();
  function OHQ(A, B, Q = () => {}, Z = () => {}) {
    let G = gj.getCurrentHub();
    let Y = bl.getCurrentScope();
    let I = Y.getSpan();
    let W = rF1(A);
    let J = sF1(G, {
      parentSpan: I,
      spanContext: W,
      forceTransaction: false,
      scope: Y
    });
    Y.setSpan(J);
    return Jl1.handleCallbackErrors(() => B(J), X => {
      if (J) {
        J.setStatus("internal_error");
      }
      Q(X, J);
    }, () => {
      if (J) {
        J.end();
      }
      Y.setSpan(I);
      Z();
    });
  }
  function Sm0(A, B) {
    let Q = rF1(A);
    return gj.runWithAsyncContext(() => {
      return bl.withScope(A.scope, Z => {
        let G = gj.getCurrentHub();
        let Y = Z.getSpan();
        let W = A.onlyIfParent && !Y ? undefined : sF1(G, {
          parentSpan: Y,
          spanContext: Q,
          forceTransaction: A.forceTransaction,
          scope: Z
        });
        return Jl1.handleCallbackErrors(() => B(W), () => {
          if (W) {
            let {
              status: J
            } = aF1.spanToJSON(W);
            if (!J || J === "ok") {
              W.setStatus("internal_error");
            }
          }
        }, () => W && W.end());
      });
    });
  }
  var RHQ = Sm0;
  function THQ(A, B) {
    let Q = rF1(A);
    return gj.runWithAsyncContext(() => {
      return bl.withScope(A.scope, Z => {
        let G = gj.getCurrentHub();
        let Y = Z.getSpan();
        let W = A.onlyIfParent && !Y ? undefined : sF1(G, {
          parentSpan: Y,
          spanContext: Q,
          forceTransaction: A.forceTransaction,
          scope: Z
        });
        function J() {
          if (W) {
            W.end();
          }
        }
        return Jl1.handleCallbackErrors(() => B(W, J), () => {
          if (W && W.isRecording()) {
            let {
              status: X
            } = aF1.spanToJSON(W);
            if (!X || X === "ok") {
              W.setStatus("internal_error");
            }
          }
        });
      });
    });
  }
  function PHQ(A) {
    if (!Pm0.hasTracingEnabled()) {
      return;
    }
    let B = rF1(A);
    let Q = gj.getCurrentHub();
    let Z = A.scope ? A.scope.getSpan() : jm0();
    if (A.onlyIfParent && !Z) {
      return;
    }
    let I = (A.scope || bl.getCurrentScope()).clone();
    return sF1(Q, {
      parentSpan: Z,
      spanContext: B,
      forceTransaction: A.forceTransaction,
      scope: I
    });
  }
  function jm0() {
    return bl.getCurrentScope().getSpan();
  }
  var SHQ = ({
    sentryTrace: A,
    baggage: B
  }, Q) => {
    let Z = bl.getCurrentScope();
    let {
      traceparentData: G,
      dynamicSamplingContext: Y,
      propagationContext: I
    } = r21.tracingContextFromHeaders(A, B);
    Z.setPropagationContext(I);
    if (LHQ.DEBUG_BUILD && G) {
      r21.logger.log(`[Tracing] Continuing trace ${G.traceId}.`);
    }
    let W = {
      ...G,
      metadata: r21.dropUndefinedKeys({
        dynamicSamplingContext: Y
      })
    };
    if (!Q) {
      return W;
    }
    return gj.runWithAsyncContext(() => {
      return Q(W);
    });
  };
  function sF1(A, {
    parentSpan: B,
    spanContext: Q,
    forceTransaction: Z,
    scope: G
  }) {
    if (!Pm0.hasTracingEnabled()) {
      return;
    }
    let Y = gj.getIsolationScope();
    let I;
    if (B && !Z) {
      I = B.startChild(Q);
    } else if (B) {
      let W = MHQ.getDynamicSamplingContextFromSpan(B);
      let {
        traceId: J,
        spanId: X
      } = B.spanContext();
      let F = aF1.spanIsSampled(B);
      I = A.startTransaction({
        traceId: J,
        parentSpanId: X,
        parentSampled: F,
        ...Q,
        metadata: {
          dynamicSamplingContext: W,
          ...Q.metadata
        }
      });
    } else {
      let {
        traceId: W,
        dsc: J,
        parentSpanId: X,
        sampled: F
      } = {
        ...Y.getPropagationContext(),
        ...G.getPropagationContext()
      };
      I = A.startTransaction({
        traceId: W,
        parentSpanId: X,
        parentSampled: F,
        ...Q,
        metadata: {
          dynamicSamplingContext: J,
          ...Q.metadata
        }
      });
    }
    G.setSpan(I);
    jHQ(I, G, Y);
    return I;
  }
  function rF1(A) {
    if (A.startTime) {
      let B = {
        ...A
      };
      B.startTimestamp = aF1.spanTimeInputToSeconds(A.startTime);
      delete B.startTime;
      return B;
    }
    return A;
  }
  var ym0 = "_sentryScope";
  var km0 = "_sentryIsolationScope";
  function jHQ(A, B, Q) {
    if (A) {
      r21.addNonEnumerableProperty(A, km0, Q);
      r21.addNonEnumerableProperty(A, ym0, B);
    }
  }
  function yHQ(A) {
    return {
      scope: A[ym0],
      isolationScope: A[km0]
    };
  }
  _m0.continueTrace = SHQ;
  _m0.getActiveSpan = jm0;
  _m0.getCapturedScopesOnSpan = yHQ;
  _m0.startActiveSpan = RHQ;
  _m0.startInactiveSpan = PHQ;
  _m0.startSpan = Sm0;
  _m0.startSpanManual = THQ;
  _m0.trace = OHQ;
}