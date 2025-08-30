vVB => {
  Object.defineProperty(vVB, "__esModule", {
    value: true
  });
  vVB.ConsoleMetricExporter = undefined;
  var xVB = g7();
  var L15 = NE0();
  class OE0 {
    _shutdown = false;
    _temporalitySelector;
    constructor(A) {
      this._temporalitySelector = A?.temporalitySelector ?? L15.DEFAULT_AGGREGATION_TEMPORALITY_SELECTOR;
    }
    export(A, B) {
      if (this._shutdown) {
        setImmediate(B, {
          code: xVB.ExportResultCode.FAILED
        });
        return;
      }
      return OE0._sendMetrics(A, B);
    }
    forceFlush() {
      return Promise.resolve();
    }
    selectAggregationTemporality(A) {
      return this._temporalitySelector(A);
    }
    shutdown() {
      this._shutdown = true;
      return Promise.resolve();
    }
    static _sendMetrics(A, B) {
      for (let Q of A.scopeMetrics) {
        for (let Z of Q.metrics) {
          console.dir({
            descriptor: Z.descriptor,
            dataPointType: Z.dataPointType,
            dataPoints: Z.dataPoints
          }, {
            depth: null
          });
        }
      }
      B({
        code: xVB.ExportResultCode.SUCCESS
      });
    }
  }
  vVB.ConsoleMetricExporter = OE0;
}