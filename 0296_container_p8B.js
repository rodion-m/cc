class p8B {
    _maxSize;
    _recordMinMax;
    kind = ru6.AggregatorKind.EXPONENTIAL_HISTOGRAM;
    constructor(A, B) {
      this._maxSize = A;
      this._recordMinMax = B;
    }
    createAccumulation(A) {
      return new i_1(A, this._maxSize, this._recordMinMax);
    }
    merge(A, B) {
      let Q = B.clone();
      Q.merge(A);
      return Q;
    }
    diff(A, B) {
      let Q = B.clone();
      Q.diff(A);
      return Q;
    }
    toMetricData(A, B, Q, Z) {
      return {
        descriptor: A,
        aggregationTemporality: B,
        dataPointType: DG1.DataPointType.EXPONENTIAL_HISTOGRAM,
        dataPoints: Q.map(([G, Y]) => {
          let I = Y.toPointValue();
          let W = A.type === DG1.InstrumentType.GAUGE || A.type === DG1.InstrumentType.UP_DOWN_COUNTER || A.type === DG1.InstrumentType.OBSERVABLE_GAUGE || A.type === DG1.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER;
          return {
            attributes: G,
            startTime: Y.startTime,
            endTime: Z,
            value: {
              min: I.hasMinMax ? I.min : undefined,
              max: I.hasMinMax ? I.max : undefined,
              sum: !W ? I.sum : undefined,
              positive: {
                offset: I.positive.offset,
                bucketCounts: I.positive.bucketCounts
              },
              negative: {
                offset: I.negative.offset,
                bucketCounts: I.negative.bucketCounts
              },
              count: I.count,
              scale: I.scale,
              zeroCount: I.zeroCount
            }
          };
        })
      };
    }
  }