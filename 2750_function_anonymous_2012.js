jNB => {
  Object.defineProperty(jNB, "__esModule", {
    value: true
  });
  jNB.Subchannel = undefined;
  var U7 = ZE();
  var b35 = dG1();
  var Gq0 = I3();
  var Mv1 = d6();
  var f35 = KH();
  var h35 = GE();
  var uM = am();
  var g35 = "subchannel";
  var u35 = 2147483647;
  class SNB {
    constructor(A, B, Q, Z, G) {
      this.channelTarget = A;
      this.subchannelAddress = B;
      this.options = Q;
      this.connector = G;
      this.connectivityState = U7.ConnectivityState.IDLE;
      this.transport = null;
      this.continueConnecting = false;
      this.stateListeners = new Set();
      this.refcount = 0;
      this.channelzEnabled = true;
      let I = {
        initialDelay: Q["grpc.initial_reconnect_backoff_ms"],
        maxDelay: Q["grpc.max_reconnect_backoff_ms"]
      };
      this.backoffTimeout = new b35.BackoffTimeout(() => {
        this.handleBackoffTimer();
      }, I);
      this.backoffTimeout.unref();
      this.subchannelAddressString = h35.subchannelAddressToString(B);
      this.keepaliveTime = Q["grpc.keepalive_time_ms"] ?? -1;
      if (Q["grpc.enable_channelz"] === 0) {
        this.channelzEnabled = false;
        this.channelzTrace = new uM.ChannelzTraceStub();
        this.callTracker = new uM.ChannelzCallTrackerStub();
        this.childrenTracker = new uM.ChannelzChildrenTrackerStub();
        this.streamTracker = new uM.ChannelzCallTrackerStub();
      } else {
        this.channelzTrace = new uM.ChannelzTrace();
        this.callTracker = new uM.ChannelzCallTracker();
        this.childrenTracker = new uM.ChannelzChildrenTracker();
        this.streamTracker = new uM.ChannelzCallTracker();
      }
      this.channelzRef = uM.registerChannelzSubchannel(this.subchannelAddressString, () => this.getChannelzInfo(), this.channelzEnabled);
      this.channelzTrace.addTrace("CT_INFO", "Subchannel created");
      this.trace("Subchannel constructed with options " + JSON.stringify(Q, undefined, 2));
      this.secureConnector = Z._createSecureConnector(A, Q);
    }
    getChannelzInfo() {
      return {
        state: this.connectivityState,
        trace: this.channelzTrace,
        callTracker: this.callTracker,
        children: this.childrenTracker.getChildLists(),
        target: this.subchannelAddressString
      };
    }
    trace(A) {
      Gq0.trace(Mv1.LogVerbosity.DEBUG, g35, "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A);
    }
    refTrace(A) {
      Gq0.trace(Mv1.LogVerbosity.DEBUG, "subchannel_refcount", "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A);
    }
    handleBackoffTimer() {
      if (this.continueConnecting) {
        this.transitionToState([U7.ConnectivityState.TRANSIENT_FAILURE], U7.ConnectivityState.CONNECTING);
      } else {
        this.transitionToState([U7.ConnectivityState.TRANSIENT_FAILURE], U7.ConnectivityState.IDLE);
      }
    }
    startBackoff() {
      this.backoffTimeout.runOnce();
    }
    stopBackoff() {
      this.backoffTimeout.stop();
      this.backoffTimeout.reset();
    }
    startConnectingInternal() {
      let A = this.options;
      if (A["grpc.keepalive_time_ms"]) {
        let B = Math.min(this.keepaliveTime, u35);
        A = Object.assign(Object.assign({}, A), {
          "grpc.keepalive_time_ms": B
        });
      }
      this.connector.connect(this.subchannelAddress, this.secureConnector, A).then(B => {
        if (this.transitionToState([U7.ConnectivityState.CONNECTING], U7.ConnectivityState.READY)) {
          this.transport = B;
          if (this.channelzEnabled) {
            this.childrenTracker.refChild(B.getChannelzRef());
          }
          B.addDisconnectListener(Q => {
            this.transitionToState([U7.ConnectivityState.READY], U7.ConnectivityState.IDLE);
            if (Q && this.keepaliveTime > 0) {
              this.keepaliveTime *= 2;
              Gq0.log(Mv1.LogVerbosity.ERROR, `Connection to ${f35.uriToString(this.channelTarget)} at ${this.subchannelAddressString} rejected by server because of excess pings. Increasing ping interval to ${this.keepaliveTime} ms`);
            }
          });
        } else {
          B.shutdown();
        }
      }, B => {
        this.transitionToState([U7.ConnectivityState.CONNECTING], U7.ConnectivityState.TRANSIENT_FAILURE, `${B}`);
      });
    }
    transitionToState(A, B, Q) {
      var Z;
      var G;
      if (A.indexOf(this.connectivityState) === -1) {
        return false;
      }
      if (Q) {
        this.trace(U7.ConnectivityState[this.connectivityState] + " -> " + U7.ConnectivityState[B] + " with error \"" + Q + "\"");
      } else {
        this.trace(U7.ConnectivityState[this.connectivityState] + " -> " + U7.ConnectivityState[B]);
      }
      if (this.channelzEnabled) {
        this.channelzTrace.addTrace("CT_INFO", "Connectivity state change to " + U7.ConnectivityState[B]);
      }
      let Y = this.connectivityState;
      this.connectivityState = B;
      switch (B) {
        case U7.ConnectivityState.READY:
          this.stopBackoff();
          break;
        case U7.ConnectivityState.CONNECTING:
          this.startBackoff();
          this.startConnectingInternal();
          this.continueConnecting = false;
          break;
        case U7.ConnectivityState.TRANSIENT_FAILURE:
          if (this.channelzEnabled && this.transport) {
            this.childrenTracker.unrefChild(this.transport.getChannelzRef());
          }
          if ((Z = this.transport) !== null && Z !== undefined) {
            Z.shutdown();
          }
          this.transport = null;
          if (!this.backoffTimeout.isRunning()) {
            process.nextTick(() => {
              this.handleBackoffTimer();
            });
          }
          break;
        case U7.ConnectivityState.IDLE:
          if (this.channelzEnabled && this.transport) {
            this.childrenTracker.unrefChild(this.transport.getChannelzRef());
          }
          if ((G = this.transport) !== null && G !== undefined) {
            G.shutdown();
          }
          this.transport = null;
          break;
        default:
          throw new Error(`Invalid state: unknown ConnectivityState ${B}`);
      }
      for (let I of this.stateListeners) {
        I(this, Y, B, this.keepaliveTime, Q);
      }
      return true;
    }
    ref() {
      this.refTrace("refcount " + this.refcount + " -> " + (this.refcount + 1));
      this.refcount += 1;
    }
    unref() {
      this.refTrace("refcount " + this.refcount + " -> " + (this.refcount - 1));
      this.refcount -= 1;
      if (this.refcount === 0) {
        this.channelzTrace.addTrace("CT_INFO", "Shutting down");
        uM.unregisterChannelzRef(this.channelzRef);
        this.secureConnector.destroy();
        process.nextTick(() => {
          this.transitionToState([U7.ConnectivityState.CONNECTING, U7.ConnectivityState.READY], U7.ConnectivityState.IDLE);
        });
      }
    }
    unrefIfOneRef() {
      if (this.refcount === 1) {
        this.unref();
        return true;
      }
      return false;
    }
    createCall(A, B, Q, Z) {
      if (!this.transport) {
        throw new Error("Cannot create call, subchannel not READY");
      }
      let G;
      if (this.channelzEnabled) {
        this.callTracker.addCallStarted();
        this.streamTracker.addCallStarted();
        G = {
          onCallEnd: Y => {
            if (Y.code === Mv1.Status.OK) {
              this.callTracker.addCallSucceeded();
            } else {
              this.callTracker.addCallFailed();
            }
          }
        };
      } else {
        G = {};
      }
      return this.transport.createCall(A, B, Q, Z, G);
    }
    startConnecting() {
      process.nextTick(() => {
        if (!this.transitionToState([U7.ConnectivityState.IDLE], U7.ConnectivityState.CONNECTING)) {
          if (this.connectivityState === U7.ConnectivityState.TRANSIENT_FAILURE) {
            this.continueConnecting = true;
          }
        }
      });
    }
    getConnectivityState() {
      return this.connectivityState;
    }
    addConnectivityStateListener(A) {
      this.stateListeners.add(A);
    }
    removeConnectivityStateListener(A) {
      this.stateListeners.delete(A);
    }
    resetBackoff() {
      process.nextTick(() => {
        this.backoffTimeout.reset();
        this.transitionToState([U7.ConnectivityState.TRANSIENT_FAILURE], U7.ConnectivityState.CONNECTING);
      });
    }
    getAddress() {
      return this.subchannelAddressString;
    }
    getChannelzRef() {
      return this.channelzRef;
    }
    isHealthy() {
      return true;
    }
    addHealthStateWatcher(A) {}
    removeHealthStateWatcher(A) {}
    getRealSubchannel() {
      return this;
    }
    realSubchannelEquals(A) {
      return A.getRealSubchannel() === this;
    }
    throttleKeepalive(A) {
      if (A > this.keepaliveTime) {
        this.keepaliveTime = A;
      }
    }
    getCallCredentials() {
      return this.secureConnector.getCallCredentials();
    }
  }
  jNB.Subchannel = SNB;
}