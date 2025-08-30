class Fl1 extends FzQ.SpanRecorder {
    constructor(A, B, Q, Z) {
      super(Z);
      this._pushActivity = A;
      this._popActivity = B;
      this.transactionSpanId = Q;
    }
    add(A) {
      if (A.spanContext().spanId !== this.transactionSpanId) {
        let B = A.end;
        A.end = (...Q) => {
          this._popActivity(A.spanContext().spanId);
          return B.apply(A, Q);
        };
        if (QV1.spanToJSON(A).timestamp === undefined) {
          this._pushActivity(A.spanContext().spanId);
        }
      }
      super.add(A);
    }
  }