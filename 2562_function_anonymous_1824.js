sFB => {
  Object.defineProperty(sFB, "__esModule", {
    value: true
  });
  sFB.LastValueAggregator = sFB.LastValueAccumulation = undefined;
  var ee6 = ne();
  var wG1 = g7();
  var A15 = cx();
  class qG1 {
    startTime;
    _current;
    sampleTime;
    constructor(A, B = 0, Q = [0, 0]) {
      this.startTime = A;
      this._current = B;
      this.sampleTime = Q;
    }
    record(A) {
      this._current = A;
      this.sampleTime = wG1.millisToHrTime(Date.now());
    }
    setStartTime(A) {
      this.startTime = A;
    }
    toPointValue() {
      return this._current;
    }
  }
  sFB.LastValueAccumulation = qG1;
  class aFB {
    kind = ee6.AggregatorKind.LAST_VALUE;
    createAccumulation(A) {
      return new qG1(A);
    }
    merge(A, B) {
      let Q = wG1.hrTimeToMicroseconds(B.sampleTime) >= wG1.hrTimeToMicroseconds(A.sampleTime) ? B : A;
      return new qG1(A.startTime, Q.toPointValue(), Q.sampleTime);
    }
    diff(A, B) {
      let Q = wG1.hrTimeToMicroseconds(B.sampleTime) >= wG1.hrTimeToMicroseconds(A.sampleTime) ? B : A;
      return new qG1(B.startTime, Q.toPointValue(), Q.sampleTime);
    }
    toMetricData(A, B, Q, Z) {
      return {
        descriptor: A,
        aggregationTemporality: B,
        dataPointType: A15.DataPointType.GAUGE,
        dataPoints: Q.map(([G, Y]) => {
          return {
            attributes: G,
            startTime: Y.startTime,
            endTime: Z,
            value: Y.toPointValue()
          };
        })
      };
    }
  }
  sFB.LastValueAggregator = aFB;
}