Tm0 => {
  Object.defineProperty(Tm0, "__esModule", {
    value: true
  });
  var wHQ = eD();
  function qHQ(A) {
    if (typeof __SENTRY_TRACING__ === "boolean" && !__SENTRY_TRACING__) {
      return false;
    }
    let B = wHQ.getClient();
    let Q = A || B && B.getOptions();
    return !!Q && (Q.enableTracing || "tracesSampleRate" in Q || "tracesSampler" in Q);
  }
  Tm0.hasTracingEnabled = qHQ;
}