am0 => {
  Object.defineProperty(am0, "__esModule", {
    value: true
  });
  var $f = EA();
  var ul = pY();
  var GV1 = e21();
  var CzQ = nF1();
  var UzQ = DK();
  function EzQ(A, B, Q) {
    if (!CzQ.hasTracingEnabled(B)) {
      A.sampled = false;
      return A;
    }
    if (A.sampled !== undefined) {
      A.setAttribute(GV1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Number(A.sampled));
      return A;
    }
    let Z;
    if (typeof B.tracesSampler === "function") {
      Z = B.tracesSampler(Q);
      A.setAttribute(GV1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Number(Z));
    } else if (Q.parentSampled !== undefined) {
      Z = Q.parentSampled;
    } else if (typeof B.tracesSampleRate !== "undefined") {
      Z = B.tracesSampleRate;
      A.setAttribute(GV1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Number(Z));
    } else {
      Z = 1;
      A.setAttribute(GV1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Z);
    }
    if (!nm0(Z)) {
      if (ul.DEBUG_BUILD) {
        $f.logger.warn("[Tracing] Discarding transaction because of invalid sample rate.");
      }
      A.sampled = false;
      return A;
    }
    if (!Z) {
      if (ul.DEBUG_BUILD) {
        $f.logger.log(`[Tracing] Discarding transaction because ${typeof B.tracesSampler === "function" ? "tracesSampler returned 0 or false" : "a negative sampling decision was inherited or tracesSampleRate is set to 0"}`);
      }
      A.sampled = false;
      return A;
    }
    A.sampled = Math.random() < Z;
    if (!A.sampled) {
      if (ul.DEBUG_BUILD) {
        $f.logger.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(Z)})`);
      }
      return A;
    }
    if (ul.DEBUG_BUILD) {
      $f.logger.log(`[Tracing] starting ${A.op} transaction - ${UzQ.spanToJSON(A).description}`);
    }
    return A;
  }
  function nm0(A) {
    if ($f.isNaN(A) || typeof A !== "number" && typeof A !== "boolean") {
      if (ul.DEBUG_BUILD) {
        $f.logger.warn(`[Tracing] Given sample rate is invalid. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(A)} of type ${JSON.stringify(typeof A)}.`);
      }
      return false;
    }
    if (A < 0 || A > 1) {
      if (ul.DEBUG_BUILD) {
        $f.logger.warn(`[Tracing] Given sample rate is invalid. Sample rate must be between 0 and 1. Got ${A}.`);
      }
      return false;
    }
    return true;
  }
  am0.isValidSampleRate = nm0;
  am0.sampleTransaction = EzQ;
}