class qE0 {
    _resolve(A) {
      switch (A.type) {
        case PM.InstrumentType.COUNTER:
        case PM.InstrumentType.UP_DOWN_COUNTER:
        case PM.InstrumentType.OBSERVABLE_COUNTER:
        case PM.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER:
          return WVB.SUM_AGGREGATION;
        case PM.InstrumentType.GAUGE:
        case PM.InstrumentType.OBSERVABLE_GAUGE:
          return WVB.LAST_VALUE_AGGREGATION;
        case PM.InstrumentType.HISTOGRAM:
          {
            if (A.advice.explicitBucketBoundaries) {
              return new $E0(A.advice.explicitBucketBoundaries);
            }
            return WVB.HISTOGRAM_AGGREGATION;
          }
      }
      W15.diag.warn(`Unable to recognize instrument type: ${A.type}`);
      return WVB.DROP_AGGREGATION;
    }
    createAggregator(A) {
      return this._resolve(A).createAggregator(A);
    }
  }