RVB => {
  Object.defineProperty(RVB, "__esModule", {
    value: true
  });
  RVB.PeriodicExportingMetricReader = undefined;
  var ME0 = F9();
  var MG1 = g7();
  var N15 = LE0();
  var MVB = vw();
  class OVB extends N15.MetricReader {
    _interval;
    _exporter;
    _exportInterval;
    _exportTimeout;
    constructor(A) {
      super({
        aggregationSelector: A.exporter.selectAggregation?.bind(A.exporter),
        aggregationTemporalitySelector: A.exporter.selectAggregationTemporality?.bind(A.exporter),
        metricProducers: A.metricProducers
      });
      if (A.exportIntervalMillis !== undefined && A.exportIntervalMillis <= 0) {
        throw Error("exportIntervalMillis must be greater than 0");
      }
      if (A.exportTimeoutMillis !== undefined && A.exportTimeoutMillis <= 0) {
        throw Error("exportTimeoutMillis must be greater than 0");
      }
      if (A.exportTimeoutMillis !== undefined && A.exportIntervalMillis !== undefined && A.exportIntervalMillis < A.exportTimeoutMillis) {
        throw Error("exportIntervalMillis must be greater than or equal to exportTimeoutMillis");
      }
      this._exportInterval = A.exportIntervalMillis ?? 60000;
      this._exportTimeout = A.exportTimeoutMillis ?? 30000;
      this._exporter = A.exporter;
    }
    async _runOnce() {
      try {
        await MVB.callWithTimeout(this._doRun(), this._exportTimeout);
      } catch (A) {
        if (A instanceof MVB.TimeoutError) {
          ME0.diag.error("Export took longer than %s milliseconds and timed out.", this._exportTimeout);
          return;
        }
        MG1.globalErrorHandler(A);
      }
    }
    async _doRun() {
      let {
        resourceMetrics: A,
        errors: B
      } = await this.collect({
        timeoutMillis: this._exportTimeout
      });
      if (B.length > 0) {
        ME0.diag.error("PeriodicExportingMetricReader: metrics collection errors", ...B);
      }
      if (A.resource.asyncAttributesPending) {
        try {
          await A.resource.waitForAsyncAttributes?.();
        } catch (Z) {
          ME0.diag.debug("Error while resolving async portion of resource: ", Z);
          MG1.globalErrorHandler(Z);
        }
      }
      if (A.scopeMetrics.length === 0) {
        return;
      }
      let Q = await MG1.internal._export(this._exporter, A);
      if (Q.code !== MG1.ExportResultCode.SUCCESS) {
        throw new Error(`PeriodicExportingMetricReader: metrics export failed (error ${Q.error})`);
      }
    }
    onInitialized() {
      this._interval = setInterval(() => {
        this._runOnce();
      }, this._exportInterval);
      MG1.unrefTimer(this._interval);
    }
    async onForceFlush() {
      await this._runOnce();
      await this._exporter.forceFlush();
    }
    async onShutdown() {
      if (this._interval) {
        clearInterval(this._interval);
      }
      await this.onForceFlush();
      await this._exporter.shutdown();
    }
  }
  RVB.PeriodicExportingMetricReader = OVB;
}