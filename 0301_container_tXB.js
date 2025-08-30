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