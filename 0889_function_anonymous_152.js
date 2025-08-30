Bu0 => {
  Object.defineProperty(Bu0, "__esModule", {
    value: true
  });
  var eg0 = jc1();
  var tD = _21();
  var Au0 = new RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$");
  function yc1(A) {
    if (!A) {
      return;
    }
    let B = A.match(Au0);
    if (!B) {
      return;
    }
    let Q;
    if (B[3] === "1") {
      Q = true;
    } else if (B[3] === "0") {
      Q = false;
    }
    return {
      traceId: B[1],
      parentSampled: Q,
      parentSpanId: B[2]
    };
  }
  function RYQ(A, B) {
    let Q = yc1(A);
    let Z = eg0.baggageHeaderToDynamicSamplingContext(B);
    let {
      traceId: G,
      parentSpanId: Y,
      parentSampled: I
    } = Q || {};
    if (!Q) {
      return {
        traceparentData: Q,
        dynamicSamplingContext: undefined,
        propagationContext: {
          traceId: G || tD.uuid4(),
          spanId: tD.uuid4().substring(16)
        }
      };
    } else {
      return {
        traceparentData: Q,
        dynamicSamplingContext: Z || {},
        propagationContext: {
          traceId: G || tD.uuid4(),
          parentSpanId: Y || tD.uuid4().substring(16),
          spanId: tD.uuid4().substring(16),
          sampled: I,
          dsc: Z || {}
        }
      };
    }
  }
  function TYQ(A, B) {
    let Q = yc1(A);
    let Z = eg0.baggageHeaderToDynamicSamplingContext(B);
    let {
      traceId: G,
      parentSpanId: Y,
      parentSampled: I
    } = Q || {};
    if (!Q) {
      return {
        traceId: G || tD.uuid4(),
        spanId: tD.uuid4().substring(16)
      };
    } else {
      return {
        traceId: G || tD.uuid4(),
        parentSpanId: Y || tD.uuid4().substring(16),
        spanId: tD.uuid4().substring(16),
        sampled: I,
        dsc: Z || {}
      };
    }
  }
  function PYQ(A = tD.uuid4(), B = tD.uuid4().substring(16), Q) {
    let Z = "";
    if (Q !== undefined) {
      Z = Q ? "-1" : "-0";
    }
    return `${A}-${B}${Z}`;
  }
  Bu0.TRACEPARENT_REGEXP = Au0;
  Bu0.extractTraceparentData = yc1;
  Bu0.generateSentryTraceHeader = PYQ;
  Bu0.propagationContextFromHeaders = TYQ;
  Bu0.tracingContextFromHeaders = RYQ;
}