LRB => {
  Object.defineProperty(LRB, "__esModule", {
    value: true
  });
  LRB.LogRecord = undefined;
  var VJ5 = F9();
  var b11 = F9();
  var Qb1 = g7();
  class NRB {
    hrTime;
    hrTimeObserved;
    spanContext;
    resource;
    instrumentationScope;
    attributes = {};
    _severityText;
    _severityNumber;
    _body;
    totalAttributesCount = 0;
    _isReadonly = false;
    _logRecordLimits;
    set severityText(A) {
      if (this._isLogRecordReadonly()) {
        return;
      }
      this._severityText = A;
    }
    get severityText() {
      return this._severityText;
    }
    set severityNumber(A) {
      if (this._isLogRecordReadonly()) {
        return;
      }
      this._severityNumber = A;
    }
    get severityNumber() {
      return this._severityNumber;
    }
    set body(A) {
      if (this._isLogRecordReadonly()) {
        return;
      }
      this._body = A;
    }
    get body() {
      return this._body;
    }
    get droppedAttributesCount() {
      return this.totalAttributesCount - Object.keys(this.attributes).length;
    }
    constructor(A, B, Q) {
      let {
        timestamp: Z,
        observedTimestamp: G,
        severityNumber: Y,
        severityText: I,
        body: W,
        attributes: J = {},
        context: X
      } = Q;
      let F = Date.now();
      this.hrTime = Qb1.timeInputToHrTime(Z ?? F);
      this.hrTimeObserved = Qb1.timeInputToHrTime(G ?? F);
      if (X) {
        let V = b11.trace.getSpanContext(X);
        if (V && b11.isSpanContextValid(V)) {
          this.spanContext = V;
        }
      }
      this.severityNumber = Y;
      this.severityText = I;
      this.body = W;
      this.resource = A.resource;
      this.instrumentationScope = B;
      this._logRecordLimits = A.logRecordLimits;
      this.setAttributes(J);
    }
    setAttribute(A, B) {
      if (this._isLogRecordReadonly()) {
        return this;
      }
      if (B === null) {
        return this;
      }
      if (A.length === 0) {
        b11.diag.warn(`Invalid attribute key: ${A}`);
        return this;
      }
      if (!Qb1.isAttributeValue(B) && (typeof B !== "object" || !!Array.isArray(B) || !(Object.keys(B).length > 0))) {
        b11.diag.warn(`Invalid attribute value set for key: ${A}`);
        return this;
      }
      this.totalAttributesCount += 1;
      if (Object.keys(this.attributes).length >= this._logRecordLimits.attributeCountLimit && !Object.prototype.hasOwnProperty.call(this.attributes, A)) {
        if (this.droppedAttributesCount === 1) {
          b11.diag.warn("Dropping extra attributes.");
        }
        return this;
      }
      if (Qb1.isAttributeValue(B)) {
        this.attributes[A] = this._truncateToSize(B);
      } else {
        this.attributes[A] = B;
      }
      return this;
    }
    setAttributes(A) {
      for (let [B, Q] of Object.entries(A)) {
        this.setAttribute(B, Q);
      }
      return this;
    }
    setBody(A) {
      this.body = A;
      return this;
    }
    setSeverityNumber(A) {
      this.severityNumber = A;
      return this;
    }
    setSeverityText(A) {
      this.severityText = A;
      return this;
    }
    _makeReadonly() {
      this._isReadonly = true;
    }
    _truncateToSize(A) {
      let B = this._logRecordLimits.attributeValueLengthLimit;
      if (B <= 0) {
        b11.diag.warn(`Attribute value limit must be positive, got ${B}`);
        return A;
      }
      if (typeof A === "string") {
        return this._truncateToLimitUtil(A, B);
      }
      if (Array.isArray(A)) {
        return A.map(Q => typeof Q === "string" ? this._truncateToLimitUtil(Q, B) : Q);
      }
      return A;
    }
    _truncateToLimitUtil(A, B) {
      if (A.length <= B) {
        return A;
      }
      return A.substring(0, B);
    }
    _isLogRecordReadonly() {
      if (this._isReadonly) {
        VJ5.diag.warn("Can not execute the operation on emitted log record");
      }
      return this._isReadonly;
    }
  }
  LRB.LogRecord = NRB;
}