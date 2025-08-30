im0 => {
  Object.defineProperty(im0, "__esModule", {
    value: true
  });
  var hX = EA();
  var CK = pY();
  var QV1 = DK();
  var FzQ = tF1();
  var VzQ = BV1();
  var ZV1 = {
    idleTimeout: 1000,
    finalTimeout: 30000,
    heartbeatInterval: 5000
  };
  var KzQ = "finishReason";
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
  class pm0 extends VzQ.Transaction {
    constructor(A, B, Q = ZV1.idleTimeout, Z = ZV1.finalTimeout, G = ZV1.heartbeatInterval, Y = false, I = false) {
      super(A, B);
      this._idleHub = B;
      this._idleTimeout = Q;
      this._finalTimeout = Z;
      this._heartbeatInterval = G;
      this._onScope = Y;
      this.activities = {};
      this._heartbeatCounter = 0;
      this._finished = false;
      this._idleTimeoutCanceledPermanently = false;
      this._beforeFinishCallbacks = [];
      this._finishReason = "externalFinish";
      this._autoFinishAllowed = !I;
      if (Y) {
        if (CK.DEBUG_BUILD) {
          hX.logger.log(`Setting idle transaction on scope. Span ID: ${this.spanContext().spanId}`);
        }
        B.getScope().setSpan(this);
      }
      if (!I) {
        this._restartIdleTimeout();
      }
      setTimeout(() => {
        if (!this._finished) {
          this.setStatus("deadline_exceeded");
          this._finishReason = "finalTimeout";
          this.end();
        }
      }, this._finalTimeout);
    }
    end(A) {
      let B = QV1.spanTimeInputToSeconds(A);
      this._finished = true;
      this.activities = {};
      if (this.op === "ui.action.click") {
        this.setAttribute(KzQ, this._finishReason);
      }
      if (this.spanRecorder) {
        if (CK.DEBUG_BUILD) {
          hX.logger.log("[Tracing] finishing IdleTransaction", new Date(B * 1000).toISOString(), this.op);
        }
        for (let Q of this._beforeFinishCallbacks) {
          Q(this, B);
        }
        this.spanRecorder.spans = this.spanRecorder.spans.filter(Q => {
          if (Q.spanContext().spanId === this.spanContext().spanId) {
            return true;
          }
          if (!QV1.spanToJSON(Q).timestamp) {
            Q.setStatus("cancelled");
            Q.end(B);
            if (CK.DEBUG_BUILD) {
              hX.logger.log("[Tracing] cancelling span since transaction ended early", JSON.stringify(Q, undefined, 2));
            }
          }
          let {
            start_timestamp: Z,
            timestamp: G
          } = QV1.spanToJSON(Q);
          let Y = Z && Z < B;
          let I = (this._finalTimeout + this._idleTimeout) / 1000;
          let W = G && Z && G - Z < I;
          if (CK.DEBUG_BUILD) {
            let J = JSON.stringify(Q, undefined, 2);
            if (!Y) {
              hX.logger.log("[Tracing] discarding Span since it happened after Transaction was finished", J);
            } else if (!W) {
              hX.logger.log("[Tracing] discarding Span since it finished after Transaction final timeout", J);
            }
          }
          return Y && W;
        });
        if (CK.DEBUG_BUILD) {
          hX.logger.log("[Tracing] flushing IdleTransaction");
        }
      } else if (CK.DEBUG_BUILD) {
        hX.logger.log("[Tracing] No active IdleTransaction");
      }
      if (this._onScope) {
        let Q = this._idleHub.getScope();
        if (Q.getTransaction() === this) {
          Q.setSpan(undefined);
        }
      }
      return super.end(A);
    }
    registerBeforeFinishCallback(A) {
      this._beforeFinishCallbacks.push(A);
    }
    initSpanRecorder(A) {
      if (!this.spanRecorder) {
        let B = Z => {
          if (this._finished) {
            return;
          }
          this._pushActivity(Z);
        };
        let Q = Z => {
          if (this._finished) {
            return;
          }
          this._popActivity(Z);
        };
        this.spanRecorder = new Fl1(B, Q, this.spanContext().spanId, A);
        if (CK.DEBUG_BUILD) {
          hX.logger.log("Starting heartbeat");
        }
        this._pingHeartbeat();
      }
      this.spanRecorder.add(this);
    }
    cancelIdleTimeout(A, {
      restartOnChildSpanChange: B
    } = {
      restartOnChildSpanChange: true
    }) {
      this._idleTimeoutCanceledPermanently = B === false;
      if (this._idleTimeoutID) {
        clearTimeout(this._idleTimeoutID);
        this._idleTimeoutID = undefined;
        if (Object.keys(this.activities).length === 0 && this._idleTimeoutCanceledPermanently) {
          this._finishReason = "cancelled";
          this.end(A);
        }
      }
    }
    setFinishReason(A) {
      this._finishReason = A;
    }
    sendAutoFinishSignal() {
      if (!this._autoFinishAllowed) {
        if (CK.DEBUG_BUILD) {
          hX.logger.log("[Tracing] Received finish signal for idle transaction.");
        }
        this._restartIdleTimeout();
        this._autoFinishAllowed = true;
      }
    }
    _restartIdleTimeout(A) {
      this.cancelIdleTimeout();
      this._idleTimeoutID = setTimeout(() => {
        if (!this._finished && Object.keys(this.activities).length === 0) {
          this._finishReason = "idleTimeout";
          this.end(A);
        }
      }, this._idleTimeout);
    }
    _pushActivity(A) {
      this.cancelIdleTimeout(undefined, {
        restartOnChildSpanChange: !this._idleTimeoutCanceledPermanently
      });
      if (CK.DEBUG_BUILD) {
        hX.logger.log(`[Tracing] pushActivity: ${A}`);
      }
      this.activities[A] = true;
      if (CK.DEBUG_BUILD) {
        hX.logger.log("[Tracing] new activities count", Object.keys(this.activities).length);
      }
    }
    _popActivity(A) {
      if (this.activities[A]) {
        if (CK.DEBUG_BUILD) {
          hX.logger.log(`[Tracing] popActivity ${A}`);
        }
        delete this.activities[A];
        if (CK.DEBUG_BUILD) {
          hX.logger.log("[Tracing] new activities count", Object.keys(this.activities).length);
        }
      }
      if (Object.keys(this.activities).length === 0) {
        let B = hX.timestampInSeconds();
        if (this._idleTimeoutCanceledPermanently) {
          if (this._autoFinishAllowed) {
            this._finishReason = "cancelled";
            this.end(B);
          }
        } else {
          this._restartIdleTimeout(B + this._idleTimeout / 1000);
        }
      }
    }
    _beat() {
      if (this._finished) {
        return;
      }
      let A = Object.keys(this.activities).join("");
      if (A === this._prevHeartbeatString) {
        this._heartbeatCounter++;
      } else {
        this._heartbeatCounter = 1;
      }
      this._prevHeartbeatString = A;
      if (this._heartbeatCounter >= 3) {
        if (this._autoFinishAllowed) {
          if (CK.DEBUG_BUILD) {
            hX.logger.log("[Tracing] Transaction finished because of no change for 3 heart beats");
          }
          this.setStatus("deadline_exceeded");
          this._finishReason = "heartbeatFailed";
          this.end();
        }
      } else {
        this._pingHeartbeat();
      }
    }
    _pingHeartbeat() {
      if (CK.DEBUG_BUILD) {
        hX.logger.log(`pinging Heartbeat -> current counter: ${this._heartbeatCounter}`);
      }
      setTimeout(() => {
        this._beat();
      }, this._heartbeatInterval);
    }
  }
  im0.IdleTransaction = pm0;
  im0.IdleTransactionSpanRecorder = Fl1;
  im0.TRACING_DEFAULTS = ZV1;
}