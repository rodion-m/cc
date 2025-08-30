Cd0 => {
  Object.defineProperty(Cd0, "__esModule", {
    value: true
  });
  var n5 = EA();
  var hDQ = YV1();
  var iq = pY();
  var Fd0 = zl1();
  var gDQ = eD();
  var uDQ = lq();
  var WV1 = JR();
  var mDQ = Xd0();
  var Vd0 = yl();
  var dDQ = Cf();
  var cDQ = fF1();
  var Kd0 = "Not capturing exception because it's already been captured.";
  class Hd0 {
    constructor(A) {
      this._options = A;
      this._integrations = {};
      this._integrationsInitialized = false;
      this._numProcessing = 0;
      this._outcomes = {};
      this._hooks = {};
      this._eventProcessors = [];
      if (A.dsn) {
        this._dsn = n5.makeDsn(A.dsn);
      } else if (iq.DEBUG_BUILD) {
        n5.logger.warn("No DSN provided, client will not send events.");
      }
      if (this._dsn) {
        let B = hDQ.getEnvelopeEndpointWithUrlEncodedAuth(this._dsn, A);
        this._transport = A.transport({
          tunnel: this._options.tunnel,
          recordDroppedEvent: this.recordDroppedEvent.bind(this),
          ...A.transportOptions,
          url: B
        });
      }
    }
    captureException(A, B, Q) {
      if (n5.checkOrSetAlreadyCaught(A)) {
        if (iq.DEBUG_BUILD) {
          n5.logger.log(Kd0);
        }
        return;
      }
      let Z = B && B.event_id;
      this._process(this.eventFromException(A, B).then(G => this._captureEvent(G, B, Q)).then(G => {
        Z = G;
      }));
      return Z;
    }
    captureMessage(A, B, Q, Z) {
      let G = Q && Q.event_id;
      let Y = n5.isParameterizedString(A) ? A : String(A);
      let I = n5.isPrimitive(A) ? this.eventFromMessage(Y, B, Q) : this.eventFromException(A, Q);
      this._process(I.then(W => this._captureEvent(W, Q, Z)).then(W => {
        G = W;
      }));
      return G;
    }
    captureEvent(A, B, Q) {
      if (B && B.originalException && n5.checkOrSetAlreadyCaught(B.originalException)) {
        if (iq.DEBUG_BUILD) {
          n5.logger.log(Kd0);
        }
        return;
      }
      let Z = B && B.event_id;
      let Y = (A.sdkProcessingMetadata || {}).capturedSpanScope;
      this._process(this._captureEvent(A, B, Y || Q).then(I => {
        Z = I;
      }));
      return Z;
    }
    captureSession(A) {
      if (typeof A.release !== "string") {
        if (iq.DEBUG_BUILD) {
          n5.logger.warn("Discarded session because of missing or non-string release");
        }
      } else {
        this.sendSession(A);
        Vd0.updateSession(A, {
          init: false
        });
      }
    }
    getDsn() {
      return this._dsn;
    }
    getOptions() {
      return this._options;
    }
    getSdkMetadata() {
      return this._options._metadata;
    }
    getTransport() {
      return this._transport;
    }
    flush(A) {
      let B = this._transport;
      if (B) {
        if (this.metricsAggregator) {
          this.metricsAggregator.flush();
        }
        return this._isClientDoneProcessing(A).then(Q => {
          return B.flush(A).then(Z => Q && Z);
        });
      } else {
        return n5.resolvedSyncPromise(true);
      }
    }
    close(A) {
      return this.flush(A).then(B => {
        this.getOptions().enabled = false;
        if (this.metricsAggregator) {
          this.metricsAggregator.close();
        }
        return B;
      });
    }
    getEventProcessors() {
      return this._eventProcessors;
    }
    addEventProcessor(A) {
      this._eventProcessors.push(A);
    }
    setupIntegrations(A) {
      if (A && !this._integrationsInitialized || this._isEnabled() && !this._integrationsInitialized) {
        this._setupIntegrations();
      }
    }
    init() {
      if (this._isEnabled()) {
        this._setupIntegrations();
      }
    }
    getIntegrationById(A) {
      return this.getIntegrationByName(A);
    }
    getIntegrationByName(A) {
      return this._integrations[A];
    }
    getIntegration(A) {
      try {
        return this._integrations[A.id] || null;
      } catch (B) {
        if (iq.DEBUG_BUILD) {
          n5.logger.warn(`Cannot retrieve integration ${A.id} from the current Client`);
        }
        return null;
      }
    }
    addIntegration(A) {
      let B = this._integrations[A.name];
      WV1.setupIntegration(this, A, this._integrations);
      if (!B) {
        WV1.afterSetupIntegrations(this, [A]);
      }
    }
    sendEvent(A, B = {}) {
      this.emit("beforeSendEvent", A, B);
      let Q = Fd0.createEventEnvelope(A, this._dsn, this._options._metadata, this._options.tunnel);
      for (let G of B.attachments || []) {
        Q = n5.addItemToEnvelope(Q, n5.createAttachmentEnvelopeItem(G, this._options.transportOptions && this._options.transportOptions.textEncoder));
      }
      let Z = this._sendEnvelope(Q);
      if (Z) {
        Z.then(G => this.emit("afterSendEvent", A, G), null);
      }
    }
    sendSession(A) {
      let B = Fd0.createSessionEnvelope(A, this._dsn, this._options._metadata, this._options.tunnel);
      this._sendEnvelope(B);
    }
    recordDroppedEvent(A, B, Q) {
      if (this._options.sendClientReports) {
        let Z = typeof Q === "number" ? Q : 1;
        let G = `${A}:${B}`;
        if (iq.DEBUG_BUILD) {
          n5.logger.log(`Recording outcome: "${G}"${Z > 1 ? ` (${Z} times)` : ""}`);
        }
        this._outcomes[G] = (this._outcomes[G] || 0) + Z;
      }
    }
    captureAggregateMetrics(A) {
      if (iq.DEBUG_BUILD) {
        n5.logger.log(`Flushing aggregated metrics, number of metrics: ${A.length}`);
      }
      let B = mDQ.createMetricEnvelope(A, this._dsn, this._options._metadata, this._options.tunnel);
      this._sendEnvelope(B);
    }
    on(A, B) {
      if (!this._hooks[A]) {
        this._hooks[A] = [];
      }
      this._hooks[A].push(B);
    }
    emit(A, ...B) {
      if (this._hooks[A]) {
        this._hooks[A].forEach(Q => Q(...B));
      }
    }
    _setupIntegrations() {
      let {
        integrations: A
      } = this._options;
      this._integrations = WV1.setupIntegrations(this, A);
      WV1.afterSetupIntegrations(this, A);
      this._integrationsInitialized = true;
    }
    _updateSessionFromEvent(A, B) {
      let Q = false;
      let Z = false;
      let G = B.exception && B.exception.values;
      if (G) {
        Z = true;
        for (let W of G) {
          let J = W.mechanism;
          if (J && J.handled === false) {
            Q = true;
            break;
          }
        }
      }
      let Y = A.status === "ok";
      if (Y && A.errors === 0 || Y && Q) {
        Vd0.updateSession(A, {
          ...(Q && {
            status: "crashed"
          }),
          errors: A.errors || Number(Z || Q)
        });
        this.captureSession(A);
      }
    }
    _isClientDoneProcessing(A) {
      return new n5.SyncPromise(B => {
        let Q = 0;
        let Z = 1;
        let G = setInterval(() => {
          if (this._numProcessing == 0) {
            clearInterval(G);
            B(true);
          } else {
            Q += Z;
            if (A && Q >= A) {
              clearInterval(G);
              B(false);
            }
          }
        }, Z);
      });
    }
    _isEnabled() {
      return this.getOptions().enabled !== false && this._transport !== undefined;
    }
    _prepareEvent(A, B, Q, Z = uDQ.getIsolationScope()) {
      let G = this.getOptions();
      let Y = Object.keys(this._integrations);
      if (!B.integrations && Y.length > 0) {
        B.integrations = Y;
      }
      this.emit("preprocessEvent", A, B);
      return cDQ.prepareEvent(G, A, B, Q, this, Z).then(I => {
        if (I === null) {
          return I;
        }
        let W = {
          ...Z.getPropagationContext(),
          ...(Q ? Q.getPropagationContext() : undefined)
        };
        if ((!I.contexts || !I.contexts.trace) && W) {
          let {
            traceId: X,
            spanId: F,
            parentSpanId: V,
            dsc: K
          } = W;
          I.contexts = {
            trace: {
              trace_id: X,
              span_id: F,
              parent_span_id: V
            },
            ...I.contexts
          };
          let H = K ? K : dDQ.getDynamicSamplingContextFromClient(X, this, Q);
          I.sdkProcessingMetadata = {
            dynamicSamplingContext: H,
            ...I.sdkProcessingMetadata
          };
        }
        return I;
      });
    }
    _captureEvent(A, B = {}, Q) {
      return this._processEvent(A, B, Q).then(Z => {
        return Z.event_id;
      }, Z => {
        if (iq.DEBUG_BUILD) {
          let G = Z;
          if (G.logLevel === "log") {
            n5.logger.log(G.message);
          } else {
            n5.logger.warn(G);
          }
        }
        return;
      });
    }
    _processEvent(A, B, Q) {
      let Z = this.getOptions();
      let {
        sampleRate: G
      } = Z;
      let Y = Dd0(A);
      let I = zd0(A);
      let W = A.type || "error";
      let J = `before send for type \`${W}\``;
      if (I && typeof G === "number" && Math.random() > G) {
        this.recordDroppedEvent("sample_rate", "error", A);
        return n5.rejectedSyncPromise(new n5.SentryError(`Discarding event because it's not included in the random sample (sampling rate = ${G})`, "log"));
      }
      let X = W === "replay_event" ? "replay" : W;
      let V = (A.sdkProcessingMetadata || {}).capturedSpanIsolationScope;
      return this._prepareEvent(A, B, Q, V).then(K => {
        if (K === null) {
          this.recordDroppedEvent("event_processor", X, A);
          throw new n5.SentryError("An event processor returned `null`, will not send event.", "log");
        }
        if (B.data && B.data.__sentry__ === true) {
          return K;
        }
        let z = pDQ(Z, K, B);
        return lDQ(z, J);
      }).then(K => {
        if (K === null) {
          this.recordDroppedEvent("before_send", X, A);
          if (Y) {
            let C = 1 + (A.spans || []).length;
            this.recordDroppedEvent("before_send", "span", C);
          }
          throw new n5.SentryError(`${J} returned \`null\`, will not send event.`, "log");
        }
        let H = Q && Q.getSession();
        if (!Y && H) {
          this._updateSessionFromEvent(H, K);
        }
        if (Y) {
          let D = K.sdkProcessingMetadata && K.sdkProcessingMetadata.spanCountBeforeProcessing || 0;
          let C = K.spans ? K.spans.length : 0;
          let w = D - C;
          if (w > 0) {
            this.recordDroppedEvent("before_send", "span", w);
          }
        }
        let z = K.transaction_info;
        if (Y && z && K.transaction !== A.transaction) {
          K.transaction_info = {
            ...z,
            source: "custom"
          };
        }
        this.sendEvent(K, B);
        return K;
      }).then(null, K => {
        if (K instanceof n5.SentryError) {
          throw K;
        }
        this.captureException(K, {
          data: {
            __sentry__: true
          },
          originalException: K
        });
        throw new n5.SentryError(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${K}`);
      });
    }
    _process(A) {
      this._numProcessing++;
      A.then(B => {
        this._numProcessing--;
        return B;
      }, B => {
        this._numProcessing--;
        return B;
      });
    }
    _sendEnvelope(A) {
      this.emit("beforeEnvelope", A);
      if (this._isEnabled() && this._transport) {
        return this._transport.send(A).then(null, B => {
          if (iq.DEBUG_BUILD) {
            n5.logger.error("Error while sending event:", B);
          }
        });
      } else if (iq.DEBUG_BUILD) {
        n5.logger.error("Transport disabled");
      }
    }
    _clearOutcomes() {
      let A = this._outcomes;
      this._outcomes = {};
      return Object.keys(A).map(B => {
        let [Q, Z] = B.split(":");
        return {
          reason: Q,
          category: Z,
          quantity: A[B]
        };
      });
    }
  }
  function lDQ(A, B) {
    let Q = `${B} must return \`null\` or a valid event.`;
    if (n5.isThenable(A)) {
      return A.then(Z => {
        if (!n5.isPlainObject(Z) && Z !== null) {
          throw new n5.SentryError(Q);
        }
        return Z;
      }, Z => {
        throw new n5.SentryError(`${B} rejected with ${Z}`);
      });
    } else if (!n5.isPlainObject(A) && A !== null) {
      throw new n5.SentryError(Q);
    }
    return A;
  }
  function pDQ(A, B, Q) {
    let {
      beforeSend: Z,
      beforeSendTransaction: G
    } = A;
    if (zd0(B) && Z) {
      return Z(B, Q);
    }
    if (Dd0(B) && G) {
      if (B.spans) {
        let Y = B.spans.length;
        B.sdkProcessingMetadata = {
          ...B.sdkProcessingMetadata,
          spanCountBeforeProcessing: Y
        };
      }
      return G(B, Q);
    }
    return B;
  }
  function zd0(A) {
    return A.type === undefined;
  }
  function Dd0(A) {
    return A.type === "transaction";
  }
  function iDQ(A) {
    let B = gDQ.getClient();
    if (!B || !B.addEventProcessor) {
      return;
    }
    B.addEventProcessor(A);
  }
  Cd0.BaseClient = Hd0;
  Cd0.addEventProcessor = iDQ;
}