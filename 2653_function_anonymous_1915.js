xCB => {
  Object.defineProperty(xCB, "__esModule", {
    value: true
  });
  xCB.toLogAttributes = xCB.createExportLogsServiceRequest = undefined;
  var VB5 = Tx1();
  var Sx1 = Px1();
  function KB5(A, B) {
    let Q = VB5.getOtlpEncoder(B);
    return {
      resourceLogs: zB5(A, Q)
    };
  }
  xCB.createExportLogsServiceRequest = KB5;
  function HB5(A) {
    let B = new Map();
    for (let Q of A) {
      let {
        resource: Z,
        instrumentationScope: {
          name: G,
          version: Y = "",
          schemaUrl: I = ""
        }
      } = Q;
      let W = B.get(Z);
      if (!W) {
        W = new Map();
        B.set(Z, W);
      }
      let J = `${G}@${Y}:${I}`;
      let X = W.get(J);
      if (!X) {
        X = [];
        W.set(J, X);
      }
      X.push(Q);
    }
    return B;
  }
  function zB5(A, B) {
    let Q = HB5(A);
    return Array.from(Q, ([Z, G]) => ({
      resource: Sx1.createResource(Z),
      scopeLogs: Array.from(G, ([, Y]) => {
        return {
          scope: Sx1.createInstrumentationScope(Y[0].instrumentationScope),
          logRecords: Y.map(I => DB5(I, B)),
          schemaUrl: Y[0].instrumentationScope.schemaUrl
        };
      }),
      schemaUrl: undefined
    }));
  }
  function DB5(A, B) {
    return {
      timeUnixNano: B.encodeHrTime(A.hrTime),
      observedTimeUnixNano: B.encodeHrTime(A.hrTimeObserved),
      severityNumber: CB5(A.severityNumber),
      severityText: A.severityText,
      body: Sx1.toAnyValue(A.body),
      attributes: _CB(A.attributes),
      droppedAttributesCount: A.droppedAttributesCount,
      flags: A.spanContext?.traceFlags,
      traceId: B.encodeOptionalSpanContext(A.spanContext?.traceId),
      spanId: B.encodeOptionalSpanContext(A.spanContext?.spanId)
    };
  }
  function CB5(A) {
    return A;
  }
  function _CB(A) {
    return Object.keys(A).map(B => Sx1.toKeyValue(B, A[B]));
  }
  xCB.toLogAttributes = _CB;
}