WVB => {
  Object.defineProperty(WVB, "__esModule", {
    value: true
  });
  WVB.DEFAULT_AGGREGATION = WVB.EXPONENTIAL_HISTOGRAM_AGGREGATION = WVB.HISTOGRAM_AGGREGATION = WVB.LAST_VALUE_AGGREGATION = WVB.SUM_AGGREGATION = WVB.DROP_AGGREGATION = WVB.DefaultAggregation = WVB.ExponentialHistogramAggregation = WVB.ExplicitBucketHistogramAggregation = WVB.HistogramAggregation = WVB.LastValueAggregation = WVB.SumAggregation = WVB.DropAggregation = undefined;
  var W15 = F9();
  var Pm = IVB();
  var PM = cx();
  class Gx1 {
    static DEFAULT_INSTANCE = new Pm.DropAggregator();
    createAggregator(A) {
      return Gx1.DEFAULT_INSTANCE;
    }
  }
  WVB.DropAggregation = Gx1;
  class NG1 {
    static MONOTONIC_INSTANCE = new Pm.SumAggregator(true);
    static NON_MONOTONIC_INSTANCE = new Pm.SumAggregator(false);
    createAggregator(A) {
      switch (A.type) {
        case PM.InstrumentType.COUNTER:
        case PM.InstrumentType.OBSERVABLE_COUNTER:
        case PM.InstrumentType.HISTOGRAM:
          return NG1.MONOTONIC_INSTANCE;
        default:
          return NG1.NON_MONOTONIC_INSTANCE;
      }
    }
  }
  WVB.SumAggregation = NG1;
  class Yx1 {
    static DEFAULT_INSTANCE = new Pm.LastValueAggregator();
    createAggregator(A) {
      return Yx1.DEFAULT_INSTANCE;
    }
  }
  WVB.LastValueAggregation = Yx1;
  class Ix1 {
    static DEFAULT_INSTANCE = new Pm.HistogramAggregator([0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1000, 2500, 5000, 7500, 10000], true);
    createAggregator(A) {
      return Ix1.DEFAULT_INSTANCE;
    }
  }
  WVB.HistogramAggregation = Ix1;
  class $E0 {
    _recordMinMax;
    _boundaries;
    constructor(A, B = true) {
      this._recordMinMax = B;
      if (A == null) {
        throw new Error("ExplicitBucketHistogramAggregation should be created with explicit boundaries, if a single bucket histogram is required, please pass an empty array");
      }
      A = A.concat();
      A = A.sort((G, Y) => G - Y);
      let Q = A.lastIndexOf(-Infinity);
      let Z = A.indexOf(Infinity);
      if (Z === -1) {
        Z = undefined;
      }
      this._boundaries = A.slice(Q + 1, Z);
    }
    createAggregator(A) {
      return new Pm.HistogramAggregator(this._boundaries, this._recordMinMax);
    }
  }
  WVB.ExplicitBucketHistogramAggregation = $E0;
  class wE0 {
    _maxSize;
    _recordMinMax;
    constructor(A = 160, B = true) {
      this._maxSize = A;
      this._recordMinMax = B;
    }
    createAggregator(A) {
      return new Pm.ExponentialHistogramAggregator(this._maxSize, this._recordMinMax);
    }
  }
  WVB.ExponentialHistogramAggregation = wE0;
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
  WVB.DefaultAggregation = qE0;
  WVB.DROP_AGGREGATION = new Gx1();
  WVB.SUM_AGGREGATION = new NG1();
  WVB.LAST_VALUE_AGGREGATION = new Yx1();
  WVB.HISTOGRAM_AGGREGATION = new Ix1();
  WVB.EXPONENTIAL_HISTOGRAM_AGGREGATION = new wE0();
  WVB.DEFAULT_AGGREGATION = new qE0();
}