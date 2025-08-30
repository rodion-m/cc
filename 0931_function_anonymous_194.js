rm0 => {
  Object.defineProperty(rm0, "__esModule", {
    value: true
  });
  var qzQ = EA();
  var NzQ = pY();
  var LzQ = lq();
  var MzQ = DK();
  var OzQ = iF1();
  var RzQ = Vl1();
  var sm0 = Kl1();
  var TzQ = BV1();
  function PzQ() {
    let B = this.getScope().getSpan();
    if (B) {
      return {
        "sentry-trace": MzQ.spanToTraceHeader(B)
      };
    } else {
      return {};
    }
  }
  function SzQ(A, B) {
    let Q = this.getClient();
    let Z = Q && Q.getOptions() || {};
    let G = Z.instrumenter || "sentry";
    let Y = A.instrumenter || "sentry";
    if (G !== Y) {
      if (NzQ.DEBUG_BUILD) {
        qzQ.logger.error(`A transaction was started with instrumenter=\`${Y}\`, but the SDK is configured with the \`${G}\` instrumenter.
The transaction will not be sampled. Please use the ${G} instrumentation to start transactions.`);
      }
      A.sampled = false;
    }
    let I = new TzQ.Transaction(A, this);
    I = sm0.sampleTransaction(I, Z, {
      name: A.name,
      parentSampled: A.parentSampled,
      transactionContext: A,
      attributes: {
        ...A.data,
        ...A.attributes
      },
      ...B
    });
    if (I.isRecording()) {
      I.initSpanRecorder(Z._experiments && Z._experiments.maxSpans);
    }
    if (Q && Q.emit) {
      Q.emit("startTransaction", I);
    }
    return I;
  }
  function jzQ(A, B, Q, Z, G, Y, I, W = false) {
    let J = A.getClient();
    let X = J && J.getOptions() || {};
    let F = new RzQ.IdleTransaction(B, A, Q, Z, I, G, W);
    F = sm0.sampleTransaction(F, X, {
      name: B.name,
      parentSampled: B.parentSampled,
      transactionContext: B,
      attributes: {
        ...B.data,
        ...B.attributes
      },
      ...Y
    });
    if (F.isRecording()) {
      F.initSpanRecorder(X._experiments && X._experiments.maxSpans);
    }
    if (J && J.emit) {
      J.emit("startTransaction", F);
    }
    return F;
  }
  function yzQ() {
    let A = LzQ.getMainCarrier();
    if (!A.__SENTRY__) {
      return;
    }
    A.__SENTRY__.extensions = A.__SENTRY__.extensions || {};
    if (!A.__SENTRY__.extensions.startTransaction) {
      A.__SENTRY__.extensions.startTransaction = SzQ;
    }
    if (!A.__SENTRY__.extensions.traceHeaders) {
      A.__SENTRY__.extensions.traceHeaders = PzQ;
    }
    OzQ.registerErrorInstrumentation();
  }
  rm0.addTracingExtensions = yzQ;
  rm0.startIdleTransaction = jzQ;
}