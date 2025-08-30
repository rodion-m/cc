eFB => {
  Object.defineProperty(eFB, "__esModule", {
    value: true
  });
  eFB.SumAggregator = eFB.SumAccumulation = undefined;
  var Q15 = ne();
  var Z15 = cx();
  class Tm {
    startTime;
    monotonic;
    _current;
    reset;
    constructor(A, B, Q = 0, Z = false) {
      this.startTime = A;
      this.monotonic = B;
      this._current = Q;
      this.reset = Z;
    }
    record(A) {
      if (this.monotonic && A < 0) {
        return;
      }
      this._current += A;
    }
    setStartTime(A) {
      this.startTime = A;
    }
    toPointValue() {
      return this._current;
    }
  }
  eFB.SumAccumulation = Tm;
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
  eFB.SumAggregator = tFB;
}