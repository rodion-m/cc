LzB => {
  Object.defineProperty(LzB, "__esModule", {
    value: true
  });
  LzB.MetricCollector = undefined;
  var uA5 = g7();
  class NzB {
    _sharedState;
    _metricReader;
    constructor(A, B) {
      this._sharedState = A;
      this._metricReader = B;
    }
    async collect(A) {
      let B = uA5.millisToHrTime(Date.now());
      let Q = [];
      let Z = [];
      let G = Array.from(this._sharedState.meterSharedStates.values()).map(async Y => {
        let I = await Y.collect(this, B, A);
        if (I?.scopeMetrics != null) {
          Q.push(I.scopeMetrics);
        }
        if (I?.errors != null) {
          Z.push(...I.errors);
        }
      });
      await Promise.all(G);
      return {
        resourceMetrics: {
          resource: this._sharedState.resource,
          scopeMetrics: Q
        },
        errors: Z
      };
    }
    async forceFlush(A) {
      await this._metricReader.forceFlush(A);
    }
    async shutdown(A) {
      await this._metricReader.shutdown(A);
    }
    selectAggregationTemporality(A) {
      return this._metricReader.selectAggregationTemporality(A);
    }
    selectAggregation(A) {
      return this._metricReader.selectAggregation(A);
    }
    selectCardinalityLimit(A) {
      return this._metricReader.selectCardinalityLimit?.(A) ?? 2000;
    }
  }
  LzB.MetricCollector = NzB;
}