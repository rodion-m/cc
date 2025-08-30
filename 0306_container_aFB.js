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