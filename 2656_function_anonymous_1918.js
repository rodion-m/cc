iCB => {
  Object.defineProperty(iCB, "__esModule", {
    value: true
  });
  iCB.createExportMetricsServiceRequest = iCB.toMetric = iCB.toScopeMetrics = iCB.toResourceMetrics = undefined;
  var mCB = F9();
  var Y11 = nx();
  var LB5 = Tx1();
  var vG1 = Px1();
  function cCB(A, B) {
    let Q = LB5.getOtlpEncoder(B);
    return {
      resource: vG1.createResource(A.resource),
      schemaUrl: undefined,
      scopeMetrics: lCB(A.scopeMetrics, Q)
    };
  }
  iCB.toResourceMetrics = cCB;
  function lCB(A, B) {
    return Array.from(A.map(Q => ({
      scope: vG1.createInstrumentationScope(Q.scope),
      metrics: Q.metrics.map(Z => pCB(Z, B)),
      schemaUrl: Q.scope.schemaUrl
    })));
  }
  iCB.toScopeMetrics = lCB;
  function pCB(A, B) {
    let Q = {
      name: A.descriptor.name,
      description: A.descriptor.description,
      unit: A.descriptor.unit
    };
    let Z = TB5(A.aggregationTemporality);
    switch (A.dataPointType) {
      case Y11.DataPointType.SUM:
        Q.sum = {
          aggregationTemporality: Z,
          isMonotonic: A.isMonotonic,
          dataPoints: dCB(A, B)
        };
        break;
      case Y11.DataPointType.GAUGE:
        Q.gauge = {
          dataPoints: dCB(A, B)
        };
        break;
      case Y11.DataPointType.HISTOGRAM:
        Q.histogram = {
          aggregationTemporality: Z,
          dataPoints: OB5(A, B)
        };
        break;
      case Y11.DataPointType.EXPONENTIAL_HISTOGRAM:
        Q.exponentialHistogram = {
          aggregationTemporality: Z,
          dataPoints: RB5(A, B)
        };
        break;
    }
    return Q;
  }
  iCB.toMetric = pCB;
  function MB5(A, B, Q) {
    let Z = {
      attributes: vG1.toAttributes(A.attributes),
      startTimeUnixNano: Q.encodeHrTime(A.startTime),
      timeUnixNano: Q.encodeHrTime(A.endTime)
    };
    switch (B) {
      case mCB.ValueType.INT:
        Z.asInt = A.value;
        break;
      case mCB.ValueType.DOUBLE:
        Z.asDouble = A.value;
        break;
    }
    return Z;
  }
  function dCB(A, B) {
    return A.dataPoints.map(Q => {
      return MB5(Q, A.descriptor.valueType, B);
    });
  }
  function OB5(A, B) {
    return A.dataPoints.map(Q => {
      let Z = Q.value;
      return {
        attributes: vG1.toAttributes(Q.attributes),
        bucketCounts: Z.buckets.counts,
        explicitBounds: Z.buckets.boundaries,
        count: Z.count,
        sum: Z.sum,
        min: Z.min,
        max: Z.max,
        startTimeUnixNano: B.encodeHrTime(Q.startTime),
        timeUnixNano: B.encodeHrTime(Q.endTime)
      };
    });
  }
  function RB5(A, B) {
    return A.dataPoints.map(Q => {
      let Z = Q.value;
      return {
        attributes: vG1.toAttributes(Q.attributes),
        count: Z.count,
        min: Z.min,
        max: Z.max,
        sum: Z.sum,
        positive: {
          offset: Z.positive.offset,
          bucketCounts: Z.positive.bucketCounts
        },
        negative: {
          offset: Z.negative.offset,
          bucketCounts: Z.negative.bucketCounts
        },
        scale: Z.scale,
        zeroCount: Z.zeroCount,
        startTimeUnixNano: B.encodeHrTime(Q.startTime),
        timeUnixNano: B.encodeHrTime(Q.endTime)
      };
    });
  }
  function TB5(A) {
    switch (A) {
      case Y11.AggregationTemporality.DELTA:
        return 1;
      case Y11.AggregationTemporality.CUMULATIVE:
        return 2;
    }
  }
  function PB5(A, B) {
    return {
      resourceMetrics: A.map(Q => cCB(Q, B))
    };
  }
  iCB.createExportMetricsServiceRequest = PB5;
}