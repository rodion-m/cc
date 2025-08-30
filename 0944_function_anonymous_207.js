Rd0 => {
  Object.defineProperty(Rd0, "__esModule", {
    value: true
  });
  var XR = EA();
  var NCQ = $l1();
  var LCQ = ql1();
  var FV1 = pY();
  var MCQ = eD();
  var OCQ = Ld0();
  var RCQ = Dl1();
  var TCQ = Hl1();
  var PCQ = DK();
  var SCQ = kl();
  vl();
  var Md0 = Cf();
  class Od0 extends NCQ.BaseClient {
    constructor(A) {
      TCQ.addTracingExtensions();
      super(A);
      if (A._experiments && A._experiments.metricsAggregator) {
        this.metricsAggregator = new OCQ.MetricsAggregator(this);
      }
    }
    eventFromException(A, B) {
      return XR.resolvedSyncPromise(XR.eventFromUnknownInput(MCQ.getClient(), this._options.stackParser, A, B));
    }
    eventFromMessage(A, B = "info", Q) {
      return XR.resolvedSyncPromise(XR.eventFromMessage(this._options.stackParser, A, B, Q, this._options.attachStacktrace));
    }
    captureException(A, B, Q) {
      if (this._options.autoSessionTracking && this._sessionFlusher && Q) {
        let Z = Q.getRequestSession();
        if (Z && Z.status === "ok") {
          Z.status = "errored";
        }
      }
      return super.captureException(A, B, Q);
    }
    captureEvent(A, B, Q) {
      if (this._options.autoSessionTracking && this._sessionFlusher && Q) {
        if ((A.type || "exception") === "exception" && A.exception && A.exception.values && A.exception.values.length > 0) {
          let Y = Q.getRequestSession();
          if (Y && Y.status === "ok") {
            Y.status = "errored";
          }
        }
      }
      return super.captureEvent(A, B, Q);
    }
    close(A) {
      if (this._sessionFlusher) {
        this._sessionFlusher.close();
      }
      return super.close(A);
    }
    initSessionFlusher() {
      let {
        release: A,
        environment: B
      } = this._options;
      if (!A) {
        if (FV1.DEBUG_BUILD) {
          XR.logger.warn("Cannot initialise an instance of SessionFlusher if no release is provided!");
        }
      } else {
        this._sessionFlusher = new RCQ.SessionFlusher(this, {
          release: A,
          environment: B
        });
      }
    }
    captureCheckIn(A, B, Q) {
      let Z = "checkInId" in A && A.checkInId ? A.checkInId : XR.uuid4();
      if (!this._isEnabled()) {
        if (FV1.DEBUG_BUILD) {
          XR.logger.warn("SDK not enabled, will not capture checkin.");
        }
        return Z;
      }
      let G = this.getOptions();
      let {
        release: Y,
        environment: I,
        tunnel: W
      } = G;
      let J = {
        check_in_id: Z,
        monitor_slug: A.monitorSlug,
        status: A.status,
        release: Y,
        environment: I
      };
      if ("duration" in A) {
        J.duration = A.duration;
      }
      if (B) {
        J.monitor_config = {
          schedule: B.schedule,
          checkin_margin: B.checkinMargin,
          max_runtime: B.maxRuntime,
          timezone: B.timezone
        };
      }
      let [X, F] = this._getTraceInfoFromScope(Q);
      if (F) {
        J.contexts = {
          trace: F
        };
      }
      let V = LCQ.createCheckInEnvelope(J, X, this.getSdkMetadata(), W, this.getDsn());
      if (FV1.DEBUG_BUILD) {
        XR.logger.info("Sending checkin:", A.monitorSlug, A.status);
      }
      this._sendEnvelope(V);
      return Z;
    }
    _captureRequestSession() {
      if (!this._sessionFlusher) {
        if (FV1.DEBUG_BUILD) {
          XR.logger.warn("Discarded request mode session because autoSessionTracking option was disabled");
        }
      } else {
        this._sessionFlusher.incrementSessionStatusCount();
      }
    }
    _prepareEvent(A, B, Q, Z) {
      if (this._options.platform) {
        A.platform = A.platform || this._options.platform;
      }
      if (this._options.runtime) {
        A.contexts = {
          ...A.contexts,
          runtime: (A.contexts || {}).runtime || this._options.runtime
        };
      }
      if (this._options.serverName) {
        A.server_name = A.server_name || this._options.serverName;
      }
      return super._prepareEvent(A, B, Q, Z);
    }
    _getTraceInfoFromScope(A) {
      if (!A) {
        return [undefined, undefined];
      }
      let B = A.getSpan();
      if (B) {
        return [SCQ.getRootSpan(B) ? Md0.getDynamicSamplingContextFromSpan(B) : undefined, PCQ.spanToTraceContext(B)];
      }
      let {
        traceId: Q,
        spanId: Z,
        parentSpanId: G,
        dsc: Y
      } = A.getPropagationContext();
      let I = {
        trace_id: Q,
        span_id: Z,
        parent_span_id: G
      };
      if (Y) {
        return [Y, I];
      }
      return [Md0.getDynamicSamplingContextFromClient(Q, this, A), I];
    }
  }
  Rd0.ServerRuntimeClient = Od0;
}