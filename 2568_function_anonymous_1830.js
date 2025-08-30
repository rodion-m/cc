NVB => {
  Object.defineProperty(NVB, "__esModule", {
    value: true
  });
  NVB.MetricReader = undefined;
  var $VB = F9();
  var Wx1 = vw();
  var wVB = NE0();
  class qVB {
    _shutdown = false;
    _metricProducers;
    _sdkMetricProducer;
    _aggregationTemporalitySelector;
    _aggregationSelector;
    _cardinalitySelector;
    constructor(A) {
      this._aggregationSelector = A?.aggregationSelector ?? wVB.DEFAULT_AGGREGATION_SELECTOR;
      this._aggregationTemporalitySelector = A?.aggregationTemporalitySelector ?? wVB.DEFAULT_AGGREGATION_TEMPORALITY_SELECTOR;
      this._metricProducers = A?.metricProducers ?? [];
      this._cardinalitySelector = A?.cardinalitySelector;
    }
    setMetricProducer(A) {
      if (this._sdkMetricProducer) {
        throw new Error("MetricReader can not be bound to a MeterProvider again.");
      }
      this._sdkMetricProducer = A;
      this.onInitialized();
    }
    selectAggregation(A) {
      return this._aggregationSelector(A);
    }
    selectAggregationTemporality(A) {
      return this._aggregationTemporalitySelector(A);
    }
    selectCardinalityLimit(A) {
      if (this._cardinalitySelector) {
        return this._cardinalitySelector(A);
      } else {
        return 2000;
      }
    }
    onInitialized() {}
    async collect(A) {
      if (this._sdkMetricProducer === undefined) {
        throw new Error("MetricReader is not bound to a MetricProducer");
      }
      if (this._shutdown) {
        throw new Error("MetricReader is shutdown");
      }
      let [B, ...Q] = await Promise.all([this._sdkMetricProducer.collect({
        timeoutMillis: A?.timeoutMillis
      }), ...this._metricProducers.map(I => I.collect({
        timeoutMillis: A?.timeoutMillis
      }))]);
      let Z = B.errors.concat(Wx1.FlatMap(Q, I => I.errors));
      let G = B.resourceMetrics.resource;
      let Y = B.resourceMetrics.scopeMetrics.concat(Wx1.FlatMap(Q, I => I.resourceMetrics.scopeMetrics));
      return {
        resourceMetrics: {
          resource: G,
          scopeMetrics: Y
        },
        errors: Z
      };
    }
    async shutdown(A) {
      if (this._shutdown) {
        $VB.diag.error("Cannot call shutdown twice.");
        return;
      }
      if (A?.timeoutMillis == null) {
        await this.onShutdown();
      } else {
        await Wx1.callWithTimeout(this.onShutdown(), A.timeoutMillis);
      }
      this._shutdown = true;
    }
    async forceFlush(A) {
      if (this._shutdown) {
        $VB.diag.warn("Cannot forceFlush on already shutdown MetricReader.");
        return;
      }
      if (A?.timeoutMillis == null) {
        await this.onForceFlush();
        return;
      }
      await Wx1.callWithTimeout(this.onForceFlush(), A.timeoutMillis);
    }
  }
  NVB.MetricReader = qVB;
}