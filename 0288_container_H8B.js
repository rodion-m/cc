class H8B {
    _boundaries;
    _recordMinMax;
    kind = Pu6.AggregatorKind.HISTOGRAM;
    constructor(A, B) {
      this._boundaries = A;
      this._recordMinMax = B;
    }
    createAccumulation(A) {
      return new zG1(A, this._boundaries, this._recordMinMax);
    }
    merge(A, B) {
      let Q = A.toPointValue();
      let Z = B.toPointValue();
      let G = Q.buckets.counts;
      let Y = Z.buckets.counts;
      let I = new Array(G.length);
      for (let X = 0; X < G.length; X++) {
        I[X] = G[X] + Y[X];
      }
      let W = Infinity;
      let J = -Infinity;
      if (this._recordMinMax) {
        if (Q.hasMinMax && Z.hasMinMax) {
          W = Math.min(Q.min, Z.min);
          J = Math.max(Q.max, Z.max);
        } else if (Q.hasMinMax) {
          W = Q.min;
          J = Q.max;
        } else if (Z.hasMinMax) {
          W = Z.min;
          J = Z.max;
        }
      }
      return new zG1(A.startTime, Q.buckets.boundaries, this._recordMinMax, {
        buckets: {
          boundaries: Q.buckets.boundaries,
          counts: I
        },
        count: Q.count + Z.count,
        sum: Q.sum + Z.sum,
        hasMinMax: this._recordMinMax && (Q.hasMinMax || Z.hasMinMax),
        min: W,
        max: J
      });
    }
    diff(A, B) {
      let Q = A.toPointValue();
      let Z = B.toPointValue();
      let G = Q.buckets.counts;
      let Y = Z.buckets.counts;
      let I = new Array(G.length);
      for (let W = 0; W < G.length; W++) {
        I[W] = Y[W] - G[W];
      }
      return new zG1(B.startTime, Q.buckets.boundaries, this._recordMinMax, {
        buckets: {
          boundaries: Q.buckets.boundaries,
          counts: I
        },
        count: Z.count - Q.count,
        sum: Z.sum - Q.sum,
        hasMinMax: false,
        min: Infinity,
        max: -Infinity
      });
    }
    toMetricData(A, B, Q, Z) {
      return {
        descriptor: A,
        aggregationTemporality: B,
        dataPointType: HG1.DataPointType.HISTOGRAM,
        dataPoints: Q.map(([G, Y]) => {
          let I = Y.toPointValue();
          let W = A.type === HG1.InstrumentType.GAUGE || A.type === HG1.InstrumentType.UP_DOWN_COUNTER || A.type === HG1.InstrumentType.OBSERVABLE_GAUGE || A.type === HG1.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER;
          return {
            attributes: G,
            startTime: Y.startTime,
            endTime: Z,
            value: {
              min: I.hasMinMax ? I.min : undefined,
              max: I.hasMinMax ? I.max : undefined,
              sum: !W ? I.sum : undefined,
              buckets: I.buckets,
              count: I.count
            }
          };
        })
      };
    }
  }