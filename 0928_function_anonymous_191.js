lm0 => {
  Object.defineProperty(lm0, "__esModule", {
    value: true
  });
  var hl = EA();
  var eF1 = pY();
  var IzQ = lq();
  var WzQ = t21();
  var AB1 = e21();
  var AV1 = DK();
  var mm0 = Cf();
  var dm0 = tF1();
  var JzQ = oF1();
  class cm0 extends dm0.Span {
    constructor(A, B) {
      super(A);
      this._contexts = {};
      this._hub = B || IzQ.getCurrentHub();
      this._name = A.name || "";
      this._metadata = {
        ...A.metadata
      };
      this._trimEnd = A.trimEnd;
      this.transaction = this;
      let Q = this._metadata.dynamicSamplingContext;
      if (Q) {
        this._frozenDynamicSamplingContext = {
          ...Q
        };
      }
    }
    get name() {
      return this._name;
    }
    set name(A) {
      this.setName(A);
    }
    get metadata() {
      return {
        source: "custom",
        spanMetadata: {},
        ...this._metadata,
        ...(this._attributes[AB1.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] && {
          source: this._attributes[AB1.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]
        }),
        ...(this._attributes[AB1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE] && {
          sampleRate: this._attributes[AB1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE]
        })
      };
    }
    set metadata(A) {
      this._metadata = A;
    }
    setName(A, B = "custom") {
      this._name = A;
      this.setAttribute(AB1.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, B);
    }
    updateName(A) {
      this._name = A;
      return this;
    }
    initSpanRecorder(A = 1000) {
      if (!this.spanRecorder) {
        this.spanRecorder = new dm0.SpanRecorder(A);
      }
      this.spanRecorder.add(this);
    }
    setContext(A, B) {
      if (B === null) {
        delete this._contexts[A];
      } else {
        this._contexts[A] = B;
      }
    }
    setMeasurement(A, B, Q = "") {
      this._measurements[A] = {
        value: B,
        unit: Q
      };
    }
    setMetadata(A) {
      this._metadata = {
        ...this._metadata,
        ...A
      };
    }
    end(A) {
      let B = AV1.spanTimeInputToSeconds(A);
      let Q = this._finishTransaction(B);
      if (!Q) {
        return;
      }
      return this._hub.captureEvent(Q);
    }
    toContext() {
      let A = super.toContext();
      return hl.dropUndefinedKeys({
        ...A,
        name: this._name,
        trimEnd: this._trimEnd
      });
    }
    updateWithContext(A) {
      super.updateWithContext(A);
      this._name = A.name || "";
      this._trimEnd = A.trimEnd;
      return this;
    }
    getDynamicSamplingContext() {
      return mm0.getDynamicSamplingContextFromSpan(this);
    }
    setHub(A) {
      this._hub = A;
    }
    getProfileId() {
      if (this._contexts !== undefined && this._contexts.profile !== undefined) {
        return this._contexts.profile.profile_id;
      }
      return;
    }
    _finishTransaction(A) {
      if (this._endTime !== undefined) {
        return;
      }
      if (!this._name) {
        if (eF1.DEBUG_BUILD) {
          hl.logger.warn("Transaction has no name, falling back to `<unlabeled transaction>`.");
        }
        this._name = "<unlabeled transaction>";
      }
      super.end(A);
      let B = this._hub.getClient();
      if (B && B.emit) {
        B.emit("finishTransaction", this);
      }
      if (this._sampled !== true) {
        if (eF1.DEBUG_BUILD) {
          hl.logger.log("[Tracing] Discarding transaction because its trace was not chosen to be sampled.");
        }
        if (B) {
          B.recordDroppedEvent("sample_rate", "transaction");
        }
        return;
      }
      let Q = this.spanRecorder ? this.spanRecorder.spans.filter(X => X !== this && AV1.spanToJSON(X).timestamp) : [];
      if (this._trimEnd && Q.length > 0) {
        let X = Q.map(F => AV1.spanToJSON(F).timestamp).filter(Boolean);
        this._endTime = X.reduce((F, V) => {
          if (F > V) {
            return F;
          } else {
            return V;
          }
        });
      }
      let {
        scope: Z,
        isolationScope: G
      } = JzQ.getCapturedScopesOnSpan(this);
      let {
        metadata: Y
      } = this;
      let {
        source: I
      } = Y;
      let W = {
        contexts: {
          ...this._contexts,
          trace: AV1.spanToTraceContext(this)
        },
        spans: Q,
        start_timestamp: this._startTime,
        tags: this.tags,
        timestamp: this._endTime,
        transaction: this._name,
        type: "transaction",
        sdkProcessingMetadata: {
          ...Y,
          capturedSpanScope: Z,
          capturedSpanIsolationScope: G,
          ...hl.dropUndefinedKeys({
            dynamicSamplingContext: mm0.getDynamicSamplingContextFromSpan(this)
          })
        },
        _metrics_summary: WzQ.getMetricSummaryJsonForSpan(this),
        ...(I && {
          transaction_info: {
            source: I
          }
        })
      };
      if (Object.keys(this._measurements).length > 0) {
        if (eF1.DEBUG_BUILD) {
          hl.logger.log("[Measurements] Adding measurements to transaction", JSON.stringify(this._measurements, undefined, 2));
        }
        W.measurements = this._measurements;
      }
      if (eF1.DEBUG_BUILD) {
        hl.logger.log(`[Tracing] Finishing ${this.op} transaction: ${this._name}.`);
      }
      return W;
    }
  }
  lm0.Transaction = cm0;
}