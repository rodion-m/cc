ou0 => {
  Object.defineProperty(ou0, "__esModule", {
    value: true
  });
  var nc1 = EA();
  var gFQ = 0;
  var au0 = 1;
  function uFQ(A) {
    let {
      spanId: B,
      traceId: Q
    } = A.spanContext();
    let {
      data: Z,
      op: G,
      parent_span_id: Y,
      status: I,
      tags: W,
      origin: J
    } = su0(A);
    return nc1.dropUndefinedKeys({
      data: Z,
      op: G,
      parent_span_id: Y,
      span_id: B,
      status: I,
      tags: W,
      trace_id: Q,
      origin: J
    });
  }
  function mFQ(A) {
    let {
      traceId: B,
      spanId: Q
    } = A.spanContext();
    let Z = ru0(A);
    return nc1.generateSentryTraceHeader(B, Q, Z);
  }
  function dFQ(A) {
    if (typeof A === "number") {
      return nu0(A);
    }
    if (Array.isArray(A)) {
      return A[0] + A[1] / 1000000000;
    }
    if (A instanceof Date) {
      return nu0(A.getTime());
    }
    return nc1.timestampInSeconds();
  }
  function nu0(A) {
    if (A > 9999999999) {
      return A / 1000;
    } else {
      return A;
    }
  }
  function su0(A) {
    if (cFQ(A)) {
      return A.getSpanJSON();
    }
    if (typeof A.toJSON === "function") {
      return A.toJSON();
    }
    return {};
  }
  function cFQ(A) {
    return typeof A.getSpanJSON === "function";
  }
  function ru0(A) {
    let {
      traceFlags: B
    } = A.spanContext();
    return Boolean(B & au0);
  }
  ou0.TRACE_FLAG_NONE = gFQ;
  ou0.TRACE_FLAG_SAMPLED = au0;
  ou0.spanIsSampled = ru0;
  ou0.spanTimeInputToSeconds = dFQ;
  ou0.spanToJSON = su0;
  ou0.spanToTraceContext = uFQ;
  ou0.spanToTraceHeader = mFQ;
}