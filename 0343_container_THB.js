class THB extends BA5.MetricStorage {
    _attributesProcessor;
    _aggregationCardinalityLimit;
    _deltaMetricStorage;
    _temporalMetricStorage;
    constructor(A, B, Q, Z, G) {
      super(A);
      this._attributesProcessor = Q;
      this._aggregationCardinalityLimit = G;
      this._deltaMetricStorage = new QA5.DeltaMetricProcessor(B, this._aggregationCardinalityLimit);
      this._temporalMetricStorage = new ZA5.TemporalMetricProcessor(B, Z);
    }
    record(A, B) {
      let Q = new GA5.AttributeHashMap();
      Array.from(A.entries()).forEach(([Z, G]) => {
        Q.set(this._attributesProcessor.process(Z), G);
      });
      this._deltaMetricStorage.batchCumulate(Q, B);
    }
    collect(A, B) {
      let Q = this._deltaMetricStorage.collect();
      return this._temporalMetricStorage.buildMetrics(A, this._instrumentDescriptor, Q, B);
    }
  }