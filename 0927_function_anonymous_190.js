um0 => {
  Object.defineProperty(um0, "__esModule", {
    value: true
  });
  var Ef = EA();
  var fm0 = pY();
  var QzQ = t21();
  var WR = e21();
  var hm0 = kl();
  var fl = DK();
  var ZzQ = vl();
  class gm0 {
    constructor(A = 1000) {
      this._maxlen = A;
      this.spans = [];
    }
    add(A) {
      if (this.spans.length > this._maxlen) {
        A.spanRecorder = undefined;
      } else {
        this.spans.push(A);
      }
    }
  }
  class Xl1 {
    constructor(A = {}) {
      this._traceId = A.traceId || Ef.uuid4();
      this._spanId = A.spanId || Ef.uuid4().substring(16);
      this._startTime = A.startTimestamp || Ef.timestampInSeconds();
      this.tags = A.tags ? {
        ...A.tags
      } : {};
      this.data = A.data ? {
        ...A.data
      } : {};
      this.instrumenter = A.instrumenter || "sentry";
      this._attributes = {};
      this.setAttributes({
        [WR.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: A.origin || "manual",
        [WR.SEMANTIC_ATTRIBUTE_SENTRY_OP]: A.op,
        ...A.attributes
      });
      this._name = A.name || A.description;
      if (A.parentSpanId) {
        this._parentSpanId = A.parentSpanId;
      }
      if ("sampled" in A) {
        this._sampled = A.sampled;
      }
      if (A.status) {
        this._status = A.status;
      }
      if (A.endTimestamp) {
        this._endTime = A.endTimestamp;
      }
      if (A.exclusiveTime !== undefined) {
        this._exclusiveTime = A.exclusiveTime;
      }
      this._measurements = A.measurements ? {
        ...A.measurements
      } : {};
    }
    get name() {
      return this._name || "";
    }
    set name(A) {
      this.updateName(A);
    }
    get description() {
      return this._name;
    }
    set description(A) {
      this._name = A;
    }
    get traceId() {
      return this._traceId;
    }
    set traceId(A) {
      this._traceId = A;
    }
    get spanId() {
      return this._spanId;
    }
    set spanId(A) {
      this._spanId = A;
    }
    set parentSpanId(A) {
      this._parentSpanId = A;
    }
    get parentSpanId() {
      return this._parentSpanId;
    }
    get sampled() {
      return this._sampled;
    }
    set sampled(A) {
      this._sampled = A;
    }
    get attributes() {
      return this._attributes;
    }
    set attributes(A) {
      this._attributes = A;
    }
    get startTimestamp() {
      return this._startTime;
    }
    set startTimestamp(A) {
      this._startTime = A;
    }
    get endTimestamp() {
      return this._endTime;
    }
    set endTimestamp(A) {
      this._endTime = A;
    }
    get status() {
      return this._status;
    }
    set status(A) {
      this._status = A;
    }
    get op() {
      return this._attributes[WR.SEMANTIC_ATTRIBUTE_SENTRY_OP];
    }
    set op(A) {
      this.setAttribute(WR.SEMANTIC_ATTRIBUTE_SENTRY_OP, A);
    }
    get origin() {
      return this._attributes[WR.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN];
    }
    set origin(A) {
      this.setAttribute(WR.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN, A);
    }
    spanContext() {
      let {
        _spanId: A,
        _traceId: B,
        _sampled: Q
      } = this;
      return {
        spanId: A,
        traceId: B,
        traceFlags: Q ? fl.TRACE_FLAG_SAMPLED : fl.TRACE_FLAG_NONE
      };
    }
    startChild(A) {
      let B = new Xl1({
        ...A,
        parentSpanId: this._spanId,
        sampled: this._sampled,
        traceId: this._traceId
      });
      B.spanRecorder = this.spanRecorder;
      if (B.spanRecorder) {
        B.spanRecorder.add(B);
      }
      let Q = hm0.getRootSpan(this);
      B.transaction = Q;
      if (fm0.DEBUG_BUILD && Q) {
        let Z = A && A.op || "< unknown op >";
        let G = fl.spanToJSON(B).description || "< unknown name >";
        let Y = Q.spanContext().spanId;
        let I = `[Tracing] Starting '${Z}' span on transaction '${G}' (${Y}).`;
        Ef.logger.log(I);
        this._logMessage = I;
      }
      return B;
    }
    setTag(A, B) {
      this.tags = {
        ...this.tags,
        [A]: B
      };
      return this;
    }
    setData(A, B) {
      this.data = {
        ...this.data,
        [A]: B
      };
      return this;
    }
    setAttribute(A, B) {
      if (B === undefined) {
        delete this._attributes[A];
      } else {
        this._attributes[A] = B;
      }
    }
    setAttributes(A) {
      Object.keys(A).forEach(B => this.setAttribute(B, A[B]));
    }
    setStatus(A) {
      this._status = A;
      return this;
    }
    setHttpStatus(A) {
      ZzQ.setHttpStatus(this, A);
      return this;
    }
    setName(A) {
      this.updateName(A);
    }
    updateName(A) {
      this._name = A;
      return this;
    }
    isSuccess() {
      return this._status === "ok";
    }
    finish(A) {
      return this.end(A);
    }
    end(A) {
      if (this._endTime) {
        return;
      }
      let B = hm0.getRootSpan(this);
      if (fm0.DEBUG_BUILD && B && B.spanContext().spanId !== this._spanId) {
        let Q = this._logMessage;
        if (Q) {
          Ef.logger.log(Q.replace("Starting", "Finishing"));
        }
      }
      this._endTime = fl.spanTimeInputToSeconds(A);
    }
    toTraceparent() {
      return fl.spanToTraceHeader(this);
    }
    toContext() {
      return Ef.dropUndefinedKeys({
        data: this._getData(),
        description: this._name,
        endTimestamp: this._endTime,
        op: this.op,
        parentSpanId: this._parentSpanId,
        sampled: this._sampled,
        spanId: this._spanId,
        startTimestamp: this._startTime,
        status: this._status,
        tags: this.tags,
        traceId: this._traceId
      });
    }
    updateWithContext(A) {
      this.data = A.data || {};
      this._name = A.name || A.description;
      this._endTime = A.endTimestamp;
      this.op = A.op;
      this._parentSpanId = A.parentSpanId;
      this._sampled = A.sampled;
      this._spanId = A.spanId || this._spanId;
      this._startTime = A.startTimestamp || this._startTime;
      this._status = A.status;
      this.tags = A.tags || {};
      this._traceId = A.traceId || this._traceId;
      return this;
    }
    getTraceContext() {
      return fl.spanToTraceContext(this);
    }
    getSpanJSON() {
      return Ef.dropUndefinedKeys({
        data: this._getData(),
        description: this._name,
        op: this._attributes[WR.SEMANTIC_ATTRIBUTE_SENTRY_OP],
        parent_span_id: this._parentSpanId,
        span_id: this._spanId,
        start_timestamp: this._startTime,
        status: this._status,
        tags: Object.keys(this.tags).length > 0 ? this.tags : undefined,
        timestamp: this._endTime,
        trace_id: this._traceId,
        origin: this._attributes[WR.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN],
        _metrics_summary: QzQ.getMetricSummaryJsonForSpan(this),
        profile_id: this._attributes[WR.SEMANTIC_ATTRIBUTE_PROFILE_ID],
        exclusive_time: this._exclusiveTime,
        measurements: Object.keys(this._measurements).length > 0 ? this._measurements : undefined
      });
    }
    isRecording() {
      return !this._endTime && !!this._sampled;
    }
    toJSON() {
      return this.getSpanJSON();
    }
    _getData() {
      let {
        data: A,
        _attributes: B
      } = this;
      let Q = Object.keys(A).length > 0;
      let Z = Object.keys(B).length > 0;
      if (!Q && !Z) {
        return;
      }
      if (Q && Z) {
        return {
          ...A,
          ...B
        };
      }
      if (Q) {
        return A;
      } else {
        return B;
      }
    }
  }
  um0.Span = Xl1;
  um0.SpanRecorder = gm0;
}