eXB => {
  Object.defineProperty(eXB, "__esModule", {
    value: true
  });
  eXB.W3CTraceContextPropagator = eXB.parseTraceParent = eXB.TRACE_STATE_HEADER = eXB.TRACE_PARENT_HEADER = undefined;
  var r_1 = F9();
  var Ge6 = CG1();
  var Ye6 = DE0();
  eXB.TRACE_PARENT_HEADER = "traceparent";
  eXB.TRACE_STATE_HEADER = "tracestate";
  var Ie6 = "00";
  var We6 = "(?!ff)[\\da-f]{2}";
  var Je6 = "(?![0]{32})[\\da-f]{32}";
  var Xe6 = "(?![0]{16})[\\da-f]{16}";
  var Fe6 = "[\\da-f]{2}";
  var Ve6 = new RegExp(`^\\s?(${We6})-(${Je6})-(${Xe6})-(${Fe6})(-.*)?\\s?$`);
  function oXB(A) {
    let B = Ve6.exec(A);
    if (!B) {
      return null;
    }
    if (B[1] === "00" && B[5]) {
      return null;
    }
    return {
      traceId: B[2],
      spanId: B[3],
      traceFlags: parseInt(B[4], 16)
    };
  }
  eXB.parseTraceParent = oXB;
  class tXB {
    inject(A, B, Q) {
      let Z = r_1.trace.getSpanContext(A);
      if (!Z || Ge6.isTracingSuppressed(A) || !r_1.isSpanContextValid(Z)) {
        return;
      }
      let G = `${Ie6}-${Z.traceId}-${Z.spanId}-0${Number(Z.traceFlags || r_1.TraceFlags.NONE).toString(16)}`;
      Q.set(B, eXB.TRACE_PARENT_HEADER, G);
      if (Z.traceState) {
        Q.set(B, eXB.TRACE_STATE_HEADER, Z.traceState.serialize());
      }
    }
    extract(A, B, Q) {
      let Z = Q.get(B, eXB.TRACE_PARENT_HEADER);
      if (!Z) {
        return A;
      }
      let G = Array.isArray(Z) ? Z[0] : Z;
      if (typeof G !== "string") {
        return A;
      }
      let Y = oXB(G);
      if (!Y) {
        return A;
      }
      Y.isRemote = true;
      let I = Q.get(B, eXB.TRACE_STATE_HEADER);
      if (I) {
        let W = Array.isArray(I) ? I.join(",") : I;
        Y.traceState = new Ye6.TraceState(typeof W === "string" ? W : undefined);
      }
      return r_1.trace.setSpanContext(A, Y);
    }
    fields() {
      return [eXB.TRACE_PARENT_HEADER, eXB.TRACE_STATE_HEADER];
    }
  }
  eXB.W3CTraceContextPropagator = tXB;
}