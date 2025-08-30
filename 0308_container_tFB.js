class tFB {
    monotonic;
    kind = Q15.AggregatorKind.SUM;
    constructor(A) {
      this.monotonic = A;
    }
    createAccumulation(A) {
      return new Tm(A, this.monotonic);
    }
    merge(A, B) {
      let Q = A.toPointValue();
      let Z = B.toPointValue();
      if (B.reset) {
        return new Tm(B.startTime, this.monotonic, Z, B.reset);
      }
      return new Tm(A.startTime, this.monotonic, Q + Z);
    }
    diff(A, B) {
      let Q = A.toPointValue();
      let Z = B.toPointValue();
      if (this.monotonic && Q > Z) {
        return new Tm(B.startTime, this.monotonic, Z, true);
      }
      return new Tm(B.startTime, this.monotonic, Z - Q);
    }
    toMetricData(A, B, Q, Z) {
      return {
        descriptor: A,
        aggregationTemporality: B,
        dataPointType: Z15.DataPointType.SUM,
        dataPoints: Q.map(([G, Y]) => {
          return {
            attributes: G,
            startTime: Y.startTime,
            endTime: Z,
            value: Y.toPointValue()
          };
        }),
        isMonotonic: this.monotonic
      };
    }
  }