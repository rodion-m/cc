YzB => {
  Object.defineProperty(YzB, "__esModule", {
    value: true
  });
  YzB.SyncMetricStorage = undefined;
  var CA5 = gE0();
  var UA5 = dE0();
  var EA5 = cE0();
  class GzB extends CA5.MetricStorage {
    _attributesProcessor;
    _aggregationCardinalityLimit;
    _deltaMetricStorage;
    _temporalMetricStorage;
    constructor(A, B, Q, Z, G) {
      super(A);
      this._attributesProcessor = Q;
      this._aggregationCardinalityLimit = G;
      this._deltaMetricStorage = new UA5.DeltaMetricProcessor(B, this._aggregationCardinalityLimit);
      this._temporalMetricStorage = new EA5.TemporalMetricProcessor(B, Z);
    }
    record(A, B, Q, Z) {
      B = this._attributesProcessor.process(B, Q);
      this._deltaMetricStorage.record(A, B, Q, Z);
    }
    collect(A, B) {
      let Q = this._deltaMetricStorage.collect();
      return this._temporalMetricStorage.buildMetrics(A, this._instrumentDescriptor, Q, B);
    }
  }
  YzB.SyncMetricStorage = GzB;
}