DVB => {
  Object.defineProperty(DVB, "__esModule", {
    value: true
  });
  DVB.toAggregation = DVB.AggregationType = undefined;
  var Sm = HVB();
  var jm;
  (function (A) {
    A[A.DEFAULT = 0] = "DEFAULT";
    A[A.DROP = 1] = "DROP";
    A[A.SUM = 2] = "SUM";
    A[A.LAST_VALUE = 3] = "LAST_VALUE";
    A[A.EXPLICIT_BUCKET_HISTOGRAM = 4] = "EXPLICIT_BUCKET_HISTOGRAM";
    A[A.EXPONENTIAL_HISTOGRAM = 5] = "EXPONENTIAL_HISTOGRAM";
  })(jm = DVB.AggregationType ||= {});
  function C15(A) {
    switch (A.type) {
      case jm.DEFAULT:
        return Sm.DEFAULT_AGGREGATION;
      case jm.DROP:
        return Sm.DROP_AGGREGATION;
      case jm.SUM:
        return Sm.SUM_AGGREGATION;
      case jm.LAST_VALUE:
        return Sm.LAST_VALUE_AGGREGATION;
      case jm.EXPONENTIAL_HISTOGRAM:
        {
          let B = A;
          return new Sm.ExponentialHistogramAggregation(B.options?.maxSize, B.options?.recordMinMax);
        }
      case jm.EXPLICIT_BUCKET_HISTOGRAM:
        {
          let B = A;
          if (B.options == null) {
            return Sm.HISTOGRAM_AGGREGATION;
          } else {
            return new Sm.ExplicitBucketHistogramAggregation(B.options?.boundaries, B.options?.recordMinMax);
          }
        }
      default:
        throw new Error("Unsupported Aggregation");
    }
  }
  DVB.toAggregation = C15;
}