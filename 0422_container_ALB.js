class ALB {
    constructor(A, B, Q, Z) {
      this.session = A;
      this.options = Q;
      this.remoteName = Z;
      this.keepaliveTimer = null;
      this.pendingSendKeepalivePing = false;
      this.activeCalls = new Set();
      this.disconnectListeners = [];
      this.disconnectHandled = false;
      this.channelzEnabled = true;
      this.keepalivesSent = 0;
      this.messagesSent = 0;
      this.messagesReceived = 0;
      this.lastMessageSentTimestamp = null;
      this.lastMessageReceivedTimestamp = null;
      this.subchannelAddressString = Tv1.subchannelAddressToString(B);
      if (Q["grpc.enable_channelz"] === 0) {
        this.channelzEnabled = false;
        this.streamTracker = new Rv1.ChannelzCallTrackerStub();
      } else {
        this.streamTracker = new Rv1.ChannelzCallTracker();
      }
      this.channelzRef = Rv1.registerChannelzSocket(this.subchannelAddressString, () => this.getChannelzInfo(), this.channelzEnabled);
      this.userAgent = [Q["grpc.primary_user_agent"], `grpc-node-js/${MZ5}`, Q["grpc.secondary_user_agent"]].filter(G => G).join(" ");
      if ("grpc.keepalive_time_ms" in Q) {
        this.keepaliveTimeMs = Q["grpc.keepalive_time_ms"];
      } else {
        this.keepaliveTimeMs = -1;
      }
      if ("grpc.keepalive_timeout_ms" in Q) {
        this.keepaliveTimeoutMs = Q["grpc.keepalive_timeout_ms"];
      } else {
        this.keepaliveTimeoutMs = yZ5;
      }
      if ("grpc.keepalive_permit_without_calls" in Q) {
        this.keepaliveWithoutCalls = Q["grpc.keepalive_permit_without_calls"] === 1;
      } else {
        this.keepaliveWithoutCalls = false;
      }
      A.once("close", () => {
        this.trace("session closed");
        this.handleDisconnect();
      });
      A.once("goaway", (G, Y, I) => {
        let W = false;
        if (G === Pv1.constants.NGHTTP2_ENHANCE_YOUR_CALM && I && I.equals(kZ5)) {
          W = true;
        }
        this.trace("connection closed by GOAWAY with code " + G + " and data " + (I === null || I === undefined ? undefined : I.toString()));
        this.reportDisconnectToOwner(W);
      });
      A.once("error", G => {
        this.trace("connection closed with error " + G.message);
        this.handleDisconnect();
      });
      A.socket.once("close", G => {
        this.trace("connection closed. hadError=" + G);
        this.handleDisconnect();
      });
      if (R11.isTracerEnabled(Dq0)) {
        A.on("remoteSettings", G => {
          this.trace("new settings received" + (this.session !== A ? " on the old connection" : "") + ": " + JSON.stringify(G));
        });
        A.on("localSettings", G => {
          this.trace("local settings acknowledged by remote" + (this.session !== A ? " on the old connection" : "") + ": " + JSON.stringify(G));
        });
      }
      if (this.keepaliveWithoutCalls) {
        this.maybeStartKeepalivePingTimer();
      }
    }
    getChannelzInfo() {
      let Z = this.session.socket;
      let G = Z.remoteAddress ? Tv1.stringToSubchannelAddress(Z.remoteAddress, Z.remotePort) : null;
      let Y = Z.localAddress ? Tv1.stringToSubchannelAddress(Z.localAddress, Z.localPort) : null;
      let I;
      if (this.session.encrypted) {
        let J = Z;
        let X = J.getCipher();
        let F = J.getCertificate();
        let V = J.getPeerCertificate();
        I = {
          cipherSuiteStandardName: X.standardName ?? null,
          cipherSuiteOtherName: X.standardName ? null : X.name,
          localCertificate: F && "raw" in F ? F.raw : null,
          remoteCertificate: V && "raw" in V ? V.raw : null
        };
      } else {
        I = null;
      }
      return {
        remoteAddress: G,
        localAddress: Y,
        security: I,
        remoteName: this.remoteName,
        streamsStarted: this.streamTracker.callsStarted,
        streamsSucceeded: this.streamTracker.callsSucceeded,
        streamsFailed: this.streamTracker.callsFailed,
        messagesSent: this.messagesSent,
        messagesReceived: this.messagesReceived,
        keepAlivesSent: this.keepalivesSent,
        lastLocalStreamCreatedTimestamp: this.streamTracker.lastCallStartedTimestamp,
        lastRemoteStreamCreatedTimestamp: null,
        lastMessageSentTimestamp: this.lastMessageSentTimestamp,
        lastMessageReceivedTimestamp: this.lastMessageReceivedTimestamp,
        localFlowControlWindow: this.session.state.localWindowSize ?? null,
        remoteFlowControlWindow: this.session.state.remoteWindowSize ?? null
      };
    }
    trace(A) {
      R11.trace(VY1.LogVerbosity.DEBUG, Dq0, "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A);
    }
    keepaliveTrace(A) {
      R11.trace(VY1.LogVerbosity.DEBUG, "keepalive", "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A);
    }
    flowControlTrace(A) {
      R11.trace(VY1.LogVerbosity.DEBUG, LZ5, "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A);
    }
    internalsTrace(A) {
      R11.trace(VY1.LogVerbosity.DEBUG, "transport_internals", "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A);
    }
    reportDisconnectToOwner(A) {
      if (this.disconnectHandled) {
        return;
      }
      this.disconnectHandled = true;
      this.disconnectListeners.forEach(B => B(A));
    }
    handleDisconnect() {
      this.clearKeepaliveTimeout();
      this.reportDisconnectToOwner(false);
      for (let A of this.activeCalls) {
        A.onDisconnect();
      }
      setImmediate(() => {
        this.session.destroy();
      });
    }
    addDisconnectListener(A) {
      this.disconnectListeners.push(A);
    }
    canSendPing() {
      return !this.session.destroyed && this.keepaliveTimeMs > 0 && (this.keepaliveWithoutCalls || this.activeCalls.size > 0);
    }
    maybeSendPing() {
      var A;
      var B;
      if (!this.canSendPing()) {
        this.pendingSendKeepalivePing = true;
        return;
      }
      if (this.keepaliveTimer) {
        console.error("keepaliveTimeout is not null");
        return;
      }
      if (this.channelzEnabled) {
        this.keepalivesSent += 1;
      }
      this.keepaliveTrace("Sending ping with timeout " + this.keepaliveTimeoutMs + "ms");
      this.keepaliveTimer = setTimeout(() => {
        this.keepaliveTimer = null;
        this.keepaliveTrace("Ping timeout passed without response");
        this.handleDisconnect();
      }, this.keepaliveTimeoutMs);
      if ((B = (A = this.keepaliveTimer).unref) !== null && B !== undefined) {
        B.call(A);
      }
      let Q = "";
      try {
        if (!this.session.ping((G, Y, I) => {
          this.clearKeepaliveTimeout();
          if (G) {
            this.keepaliveTrace("Ping failed with error " + G.message);
            this.handleDisconnect();
          } else {
            this.keepaliveTrace("Received ping response");
            this.maybeStartKeepalivePingTimer();
          }
        })) {
          Q = "Ping returned false";
        }
      } catch (Z) {
        Q = (Z instanceof Error ? Z.message : "") || "Unknown error";
      }
      if (Q) {
        this.keepaliveTrace("Ping send failed: " + Q);
        this.handleDisconnect();
      }
    }
    maybeStartKeepalivePingTimer() {
      var A;
      var B;
      if (!this.canSendPing()) {
        return;
      }
      if (this.pendingSendKeepalivePing) {
        this.pendingSendKeepalivePing = false;
        this.maybeSendPing();
      } else if (!this.keepaliveTimer) {
        this.keepaliveTrace("Starting keepalive timer for " + this.keepaliveTimeMs + "ms");
        this.keepaliveTimer = setTimeout(() => {
          this.keepaliveTimer = null;
          this.maybeSendPing();
        }, this.keepaliveTimeMs);
        if ((B = (A = this.keepaliveTimer).unref) !== null && B !== undefined) {
          B.call(A);
        }
      }
    }
    clearKeepaliveTimeout() {
      if (this.keepaliveTimer) {
        clearTimeout(this.keepaliveTimer);
        this.keepaliveTimer = null;
      }
    }
    removeActiveCall(A) {
      this.activeCalls.delete(A);
      if (this.activeCalls.size === 0) {
        this.session.unref();
      }
    }
    addActiveCall(A) {
      this.activeCalls.add(A);
      if (this.activeCalls.size === 1) {
        this.session.ref();
        if (!this.keepaliveWithoutCalls) {
          this.maybeStartKeepalivePingTimer();
        }
      }
    }
    createCall(A, B, Q, Z, G) {
      let Y = A.toHttp2Headers();
      Y[OZ5] = B;
      Y[jZ5] = this.userAgent;
      Y[RZ5] = "application/grpc";
      Y[TZ5] = "POST";
      Y[PZ5] = Q;
      Y[SZ5] = "trailers";
      let I;
      try {
        I = this.session.request(Y);
      } catch (X) {
        this.handleDisconnect();
        throw X;
      }
      this.flowControlTrace("local window size: " + this.session.state.localWindowSize + " remote window size: " + this.session.state.remoteWindowSize);
      this.internalsTrace("session.closed=" + this.session.closed + " session.destroyed=" + this.session.destroyed + " session.socket.destroyed=" + this.session.socket.destroyed);
      let W;
      let J;
      if (this.channelzEnabled) {
        this.streamTracker.addCallStarted();
        W = {
          addMessageSent: () => {
            var X;
            this.messagesSent += 1;
            this.lastMessageSentTimestamp = new Date();
            if ((X = G.addMessageSent) !== null && X !== undefined) {
              X.call(G);
            }
          },
          addMessageReceived: () => {
            var X;
            this.messagesReceived += 1;
            this.lastMessageReceivedTimestamp = new Date();
            if ((X = G.addMessageReceived) !== null && X !== undefined) {
              X.call(G);
            }
          },
          onCallEnd: X => {
            var F;
            if ((F = G.onCallEnd) !== null && F !== undefined) {
              F.call(G, X);
            }
            this.removeActiveCall(J);
          },
          onStreamEnd: X => {
            var F;
            if (X) {
              this.streamTracker.addCallSucceeded();
            } else {
              this.streamTracker.addCallFailed();
            }
            if ((F = G.onStreamEnd) !== null && F !== undefined) {
              F.call(G, X);
            }
          }
        };
      } else {
        W = {
          addMessageSent: () => {
            var X;
            if ((X = G.addMessageSent) !== null && X !== undefined) {
              X.call(G);
            }
          },
          addMessageReceived: () => {
            var X;
            if ((X = G.addMessageReceived) !== null && X !== undefined) {
              X.call(G);
            }
          },
          onCallEnd: X => {
            var F;
            if ((F = G.onCallEnd) !== null && F !== undefined) {
              F.call(G, X);
            }
            this.removeActiveCall(J);
          },
          onStreamEnd: X => {
            var F;
            if ((F = G.onStreamEnd) !== null && F !== undefined) {
              F.call(G, X);
            }
          }
        };
      }
      J = new qZ5.Http2SubchannelCall(I, W, Z, this, NZ5.getNextCallNumber());
      this.addActiveCall(J);
      return J;
    }
    getChannelzRef() {
      return this.channelzRef;
    }
    getPeerName() {
      return this.subchannelAddressString;
    }
    getOptions() {
      return this.options;
    }
    shutdown() {
      this.session.close();
      Rv1.unregisterChannelzRef(this.channelzRef);
    }
  }