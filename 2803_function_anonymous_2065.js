uRB => {
  Object.defineProperty(uRB, "__esModule", {
    value: true
  });
  uRB.LoggerProviderSharedState = undefined;
  var EJ5 = qN0();
  class gRB {
    resource;
    forceFlushTimeoutMillis;
    logRecordLimits;
    loggers = new Map();
    activeProcessor;
    registeredLogRecordProcessors = [];
    constructor(A, B, Q) {
      this.resource = A;
      this.forceFlushTimeoutMillis = B;
      this.logRecordLimits = Q;
      this.activeProcessor = new EJ5.NoopLogRecordProcessor();
    }
  }
  uRB.LoggerProviderSharedState = gRB;
}