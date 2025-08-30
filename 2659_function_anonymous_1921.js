QUB => {
  Object.defineProperty(QUB, "__esModule", {
    value: true
  });
  QUB.createExportTraceServiceRequest = QUB.toOtlpSpanEvent = QUB.toOtlpLink = QUB.sdkSpanToOtlpSpan = undefined;
  var bG1 = Px1();
  var fB5 = Tx1();
  function eCB(A, B) {
    let Q = A.spanContext();
    let Z = A.status;
    let G = A.parentSpanContext?.spanId ? B.encodeSpanContext(A.parentSpanContext?.spanId) : undefined;
    return {
      traceId: B.encodeSpanContext(Q.traceId),
      spanId: B.encodeSpanContext(Q.spanId),
      parentSpanId: G,
      traceState: Q.traceState?.serialize(),
      name: A.name,
      kind: A.kind == null ? 0 : A.kind + 1,
      startTimeUnixNano: B.encodeHrTime(A.startTime),
      endTimeUnixNano: B.encodeHrTime(A.endTime),
      attributes: bG1.toAttributes(A.attributes),
      droppedAttributesCount: A.droppedAttributesCount,
      events: A.events.map(Y => BUB(Y, B)),
      droppedEventsCount: A.droppedEventsCount,
      status: {
        code: Z.code,
        message: Z.message
      },
      links: A.links.map(Y => AUB(Y, B)),
      droppedLinksCount: A.droppedLinksCount
    };
  }
  QUB.sdkSpanToOtlpSpan = eCB;
  function AUB(A, B) {
    return {
      attributes: A.attributes ? bG1.toAttributes(A.attributes) : [],
      spanId: B.encodeSpanContext(A.context.spanId),
      traceId: B.encodeSpanContext(A.context.traceId),
      traceState: A.context.traceState?.serialize(),
      droppedAttributesCount: A.droppedAttributesCount || 0
    };
  }
  QUB.toOtlpLink = AUB;
  function BUB(A, B) {
    return {
      attributes: A.attributes ? bG1.toAttributes(A.attributes) : [],
      name: A.name,
      timeUnixNano: B.encodeHrTime(A.time),
      droppedAttributesCount: A.droppedAttributesCount || 0
    };
  }
  QUB.toOtlpSpanEvent = BUB;
  function hB5(A, B) {
    let Q = fB5.getOtlpEncoder(B);
    return {
      resourceSpans: uB5(A, Q)
    };
  }
  QUB.createExportTraceServiceRequest = hB5;
  function gB5(A) {
    let B = new Map();
    for (let Q of A) {
      let Z = B.get(Q.resource);
      if (!Z) {
        Z = new Map();
        B.set(Q.resource, Z);
      }
      let G = `${Q.instrumentationScope.name}@${Q.instrumentationScope.version || ""}:${Q.instrumentationScope.schemaUrl || ""}`;
      let Y = Z.get(G);
      if (!Y) {
        Y = [];
        Z.set(G, Y);
      }
      Y.push(Q);
    }
    return B;
  }
  function uB5(A, B) {
    let Q = gB5(A);
    let Z = [];
    let G = Q.entries();
    let Y = G.next();
    while (!Y.done) {
      let [I, W] = Y.value;
      let J = [];
      let X = W.values();
      let F = X.next();
      while (!F.done) {
        let K = F.value;
        if (K.length > 0) {
          let H = K.map(z => eCB(z, B));
          J.push({
            scope: bG1.createInstrumentationScope(K[0].instrumentationScope),
            spans: H,
            schemaUrl: K[0].instrumentationScope.schemaUrl
          });
        }
        F = X.next();
      }
      let V = {
        resource: bG1.createResource(I),
        scopeSpans: J,
        schemaUrl: undefined
      };
      Z.push(V);
      Y = G.next();
    }
    return Z;
  }
}