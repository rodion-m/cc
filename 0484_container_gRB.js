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