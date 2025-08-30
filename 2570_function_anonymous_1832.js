yVB => {
  Object.defineProperty(yVB, "__esModule", {
    value: true
  });
  yVB.InMemoryMetricExporter = undefined;
  var SVB = g7();
  class jVB {
    _shutdown = false;
    _aggregationTemporality;
    _metrics = [];
    constructor(A) {
      this._aggregationTemporality = A;
    }
    export(A, B) {
      if (this._shutdown) {
        setTimeout(() => B({
          code: SVB.ExportResultCode.FAILED
        }), 0);
        return;
      }
      this._metrics.push(A);
      setTimeout(() => B({
        code: SVB.ExportResultCode.SUCCESS
      }), 0);
    }
    getMetrics() {
      return this._metrics;
    }
    forceFlush() {
      return Promise.resolve();
    }
    reset() {
      this._metrics = [];
    }
    selectAggregationTemporality(A) {
      return this._aggregationTemporality;
    }
    shutdown() {
      this._shutdown = true;
      return Promise.resolve();
    }
  }
  yVB.InMemoryMetricExporter = jVB;
}