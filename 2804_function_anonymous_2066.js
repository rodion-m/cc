iRB => {
  Object.defineProperty(iRB, "__esModule", {
    value: true
  });
  iRB.LoggerProvider = iRB.DEFAULT_LOGGER_NAME = undefined;
  var OY1 = F9();
  var $J5 = iU0();
  var wJ5 = Kx1();
  var cRB = g7();
  var qJ5 = PRB();
  var lRB = yRB();
  var NJ5 = vRB();
  var LJ5 = dRB();
  iRB.DEFAULT_LOGGER_NAME = "unknown";
  class pRB {
    _shutdownOnce;
    _sharedState;
    constructor(A = {}) {
      let B = cRB.merge({}, lRB.loadDefaultConfig(), A);
      let Q = A.resource ?? wJ5.defaultResource();
      this._sharedState = new LJ5.LoggerProviderSharedState(Q, B.forceFlushTimeoutMillis, lRB.reconfigureLimits(B.logRecordLimits));
      this._shutdownOnce = new cRB.BindOnceFuture(this._shutdown, this);
    }
    getLogger(A, B, Q) {
      if (this._shutdownOnce.isCalled) {
        OY1.diag.warn("A shutdown LoggerProvider cannot provide a Logger");
        return $J5.NOOP_LOGGER;
      }
      if (!A) {
        OY1.diag.warn("Logger requested without instrumentation scope name.");
      }
      let Z = A || iRB.DEFAULT_LOGGER_NAME;
      let G = `${Z}@${B || ""}:${Q?.schemaUrl || ""}`;
      if (!this._sharedState.loggers.has(G)) {
        this._sharedState.loggers.set(G, new qJ5.Logger({
          name: Z,
          version: B,
          schemaUrl: Q?.schemaUrl
        }, this._sharedState));
      }
      return this._sharedState.loggers.get(G);
    }
    addLogRecordProcessor(A) {
      if (this._sharedState.registeredLogRecordProcessors.length === 0) {
        this._sharedState.activeProcessor.shutdown().catch(B => OY1.diag.error("Error while trying to shutdown current log record processor", B));
      }
      this._sharedState.registeredLogRecordProcessors.push(A);
      this._sharedState.activeProcessor = new NJ5.MultiLogRecordProcessor(this._sharedState.registeredLogRecordProcessors, this._sharedState.forceFlushTimeoutMillis);
    }
    forceFlush() {
      if (this._shutdownOnce.isCalled) {
        OY1.diag.warn("invalid attempt to force flush after LoggerProvider shutdown");
        return this._shutdownOnce.promise;
      }
      return this._sharedState.activeProcessor.forceFlush();
    }
    shutdown() {
      if (this._shutdownOnce.isCalled) {
        OY1.diag.warn("shutdown may only be called once per LoggerProvider");
        return this._shutdownOnce.promise;
      }
      return this._shutdownOnce.call();
    }
    _shutdown() {
      return this._sharedState.activeProcessor.shutdown();
    }
  }
  iRB.LoggerProvider = pRB;
}