class oLB {
    constructor(A, B, Q) {
      var J;
      this.credentials = B;
      this.options = Q;
      this.connectivityState = XE.ConnectivityState.IDLE;
      this.currentPicker = new Rq0.UnavailablePicker();
      this.configSelectionQueue = [];
      this.pickQueue = [];
      this.connectivityStateWatchers = [];
      this.callRefTimer = null;
      this.configSelector = null;
      this.currentResolutionError = null;
      this.wrappedSubchannels = new Set();
      this.callCount = 0;
      this.idleTimer = null;
      this.channelzEnabled = true;
      this.randomChannelId = Math.floor(Math.random() * Number.MAX_SAFE_INTEGER);
      if (typeof A !== "string") {
        throw new TypeError("Channel target must be a string");
      }
      if (!(B instanceof LG5.ChannelCredentials)) {
        throw new TypeError("Channel credentials must be a ChannelCredentials object");
      }
      if (Q) {
        if (typeof Q !== "object") {
          throw new TypeError("Channel options must be an object");
        }
      }
      this.channelzInfoTracker = new rLB(A);
      let X = fv1.parseUri(A);
      if (X === null) {
        throw new Error(`Could not parse target name "${A}"`);
      }
      let F = nLB.mapUriDefaultScheme(X);
      if (F === null) {
        throw new Error(`Could not find a default scheme for target name "${A}"`);
      }
      if (this.options["grpc.enable_channelz"] === 0) {
        this.channelzEnabled = false;
      }
      this.channelzRef = DY1.registerChannelzChannel(A, this.channelzInfoTracker.getChannelzInfoCallback(), this.channelzEnabled);
      if (this.channelzEnabled) {
        this.channelzInfoTracker.trace.addTrace("CT_INFO", "Channel created");
      }
      if (this.options["grpc.default_authority"]) {
        this.defaultAuthority = this.options["grpc.default_authority"];
      } else {
        this.defaultAuthority = nLB.getDefaultAuthority(F);
      }
      let V = SG5.mapProxyName(F, Q);
      this.target = V.target;
      this.options = Object.assign({}, this.options, V.extraOptions);
      this.subchannelPool = OG5.getSubchannelPool((Q["grpc.use_local_subchannel_pool"] ?? 0) === 0);
      this.retryBufferTracker = new Oq0.MessageBufferTracker(Q["grpc.retry_buffer_size"] ?? hG5, Q["grpc.per_rpc_retry_buffer_size"] ?? gG5);
      this.keepaliveTime = Q["grpc.keepalive_time_ms"] ?? -1;
      this.idleTimeoutMs = Math.max(Q["grpc.client_idle_timeout_ms"] ?? fG5, bG5);
      let K = {
        createSubchannel: (z, D) => {
          let C = {};
          for (let [N, T] of Object.entries(D)) {
            if (!N.startsWith(tLB.SUBCHANNEL_ARGS_EXCLUDE_KEY_PREFIX)) {
              C[N] = T;
            }
          }
          let w = this.subchannelPool.getOrCreateSubchannel(this.target, z, C, this.credentials);
          w.throttleKeepalive(this.keepaliveTime);
          if (this.channelzEnabled) {
            this.channelzInfoTracker.trace.addTrace("CT_INFO", "Created subchannel or used existing subchannel", w.getChannelzRef());
          }
          return new aLB(w, this);
        },
        updateState: (z, D) => {
          this.currentPicker = D;
          let C = this.pickQueue.slice();
          this.pickQueue = [];
          if (C.length > 0) {
            this.callRefTimerUnref();
          }
          for (let w of C) {
            w.doPick();
          }
          this.updateState(z);
        },
        requestReresolution: () => {
          throw new Error("Resolving load balancer should never call requestReresolution");
        },
        addChannelzChild: z => {
          if (this.channelzEnabled) {
            this.channelzInfoTracker.childrenTracker.refChild(z);
          }
        },
        removeChannelzChild: z => {
          if (this.channelzEnabled) {
            this.channelzInfoTracker.childrenTracker.unrefChild(z);
          }
        }
      };
      this.resolvingLoadBalancer = new MG5.ResolvingLoadBalancer(this.target, K, Q, (z, D) => {
        var C;
        if (z.retryThrottling) {
          hv1.set(this.getTarget(), new Oq0.RetryThrottler(z.retryThrottling.maxTokens, z.retryThrottling.tokenRatio, hv1.get(this.getTarget())));
        } else {
          hv1.delete(this.getTarget());
        }
        if (this.channelzEnabled) {
          this.channelzInfoTracker.trace.addTrace("CT_INFO", "Address resolution succeeded");
        }
        if ((C = this.configSelector) !== null && C !== undefined) {
          C.unref();
        }
        this.configSelector = D;
        this.currentResolutionError = null;
        process.nextTick(() => {
          let w = this.configSelectionQueue;
          this.configSelectionQueue = [];
          if (w.length > 0) {
            this.callRefTimerUnref();
          }
          for (let L of w) {
            L.getConfig();
          }
        });
      }, z => {
        if (this.channelzEnabled) {
          this.channelzInfoTracker.trace.addTrace("CT_WARNING", "Address resolution failed with code " + z.code + " and details \"" + z.details + "\"");
        }
        if (this.configSelectionQueue.length > 0) {
          this.trace("Name resolution failed with calls queued for config selection");
        }
        if (this.configSelector === null) {
          this.currentResolutionError = Object.assign(Object.assign({}, _G5.restrictControlPlaneStatusCode(z.code, z.details)), {
            metadata: z.metadata
          });
        }
        let D = this.configSelectionQueue;
        this.configSelectionQueue = [];
        if (D.length > 0) {
          this.callRefTimerUnref();
        }
        for (let C of D) {
          C.reportResolverError(z);
        }
      });
      this.filterStackFactory = new TG5.FilterStackFactory([new PG5.CompressionFilterFactory(this, this.options)]);
      this.trace("Channel constructed with options " + JSON.stringify(Q, undefined, 2));
      let H = new Error();
      if (bv1.isTracerEnabled("channel_stacktrace")) {
        bv1.trace(Fv.LogVerbosity.DEBUG, "channel_stacktrace", `${"(" + this.channelzRef.id}) Channel constructed 
${(J = H.stack) === null || J === undefined ? undefined : J.substring(H.stack.indexOf(`
`) + 1)}`);
      }
      this.lastActivityTimestamp = new Date();
    }
    trace(A, B) {
      bv1.trace(B ?? Fv.LogVerbosity.DEBUG, "channel", "(" + this.channelzRef.id + ") " + fv1.uriToString(this.target) + " " + A);
    }
    callRefTimerRef() {
      var A;
      var B;
      var Q;
      var Z;
      if (!this.callRefTimer) {
        this.callRefTimer = setInterval(() => {}, vG5);
      }
      if (!((B = (A = this.callRefTimer).hasRef) === null || B === undefined ? undefined : B.call(A))) {
        this.trace("callRefTimer.ref | configSelectionQueue.length=" + this.configSelectionQueue.length + " pickQueue.length=" + this.pickQueue.length);
        if ((Z = (Q = this.callRefTimer).ref) !== null && Z !== undefined) {
          Z.call(Q);
        }
      }
    }
    callRefTimerUnref() {
      var B;
      var Q;
      if (!this.callRefTimer?.hasRef || this.callRefTimer.hasRef()) {
        this.trace("callRefTimer.unref | configSelectionQueue.length=" + this.configSelectionQueue.length + " pickQueue.length=" + this.pickQueue.length);
        if ((Q = (B = this.callRefTimer) === null || B === undefined ? undefined : B.unref) !== null && Q !== undefined) {
          Q.call(B);
        }
      }
    }
    removeConnectivityStateWatcher(A) {
      let B = this.connectivityStateWatchers.findIndex(Q => Q === A);
      if (B >= 0) {
        this.connectivityStateWatchers.splice(B, 1);
      }
    }
    updateState(A) {
      bv1.trace(Fv.LogVerbosity.DEBUG, "connectivity_state", "(" + this.channelzRef.id + ") " + fv1.uriToString(this.target) + " " + XE.ConnectivityState[this.connectivityState] + " -> " + XE.ConnectivityState[A]);
      if (this.channelzEnabled) {
        this.channelzInfoTracker.trace.addTrace("CT_INFO", "Connectivity state change to " + XE.ConnectivityState[A]);
      }
      this.connectivityState = A;
      this.channelzInfoTracker.state = A;
      let B = this.connectivityStateWatchers.slice();
      for (let Q of B) {
        if (A !== Q.currentState) {
          if (Q.timer) {
            clearTimeout(Q.timer);
          }
          this.removeConnectivityStateWatcher(Q);
          Q.callback();
        }
      }
      if (A !== XE.ConnectivityState.TRANSIENT_FAILURE) {
        this.currentResolutionError = null;
      }
    }
    throttleKeepalive(A) {
      if (A > this.keepaliveTime) {
        this.keepaliveTime = A;
        for (let B of this.wrappedSubchannels) {
          B.throttleKeepalive(A);
        }
      }
    }
    addWrappedSubchannel(A) {
      this.wrappedSubchannels.add(A);
    }
    removeWrappedSubchannel(A) {
      this.wrappedSubchannels.delete(A);
    }
    doPick(A, B) {
      return this.currentPicker.pick({
        metadata: A,
        extraPickInfo: B
      });
    }
    queueCallForPick(A) {
      this.pickQueue.push(A);
      this.callRefTimerRef();
    }
    getConfig(A, B) {
      if (this.connectivityState !== XE.ConnectivityState.SHUTDOWN) {
        this.resolvingLoadBalancer.exitIdle();
      }
      if (this.configSelector) {
        return {
          type: "SUCCESS",
          config: this.configSelector.invoke(A, B, this.randomChannelId)
        };
      } else if (this.currentResolutionError) {
        return {
          type: "ERROR",
          error: this.currentResolutionError
        };
      } else {
        return {
          type: "NONE"
        };
      }
    }
    queueCallForConfig(A) {
      this.configSelectionQueue.push(A);
      this.callRefTimerRef();
    }
    enterIdle() {
      this.resolvingLoadBalancer.destroy();
      this.updateState(XE.ConnectivityState.IDLE);
      this.currentPicker = new Rq0.QueuePicker(this.resolvingLoadBalancer);
      if (this.idleTimer) {
        clearTimeout(this.idleTimer);
        this.idleTimer = null;
      }
      if (this.callRefTimer) {
        clearInterval(this.callRefTimer);
        this.callRefTimer = null;
      }
    }
    startIdleTimeout(A) {
      var B;
      var Q;
      this.idleTimer = setTimeout(() => {
        if (this.callCount > 0) {
          this.startIdleTimeout(this.idleTimeoutMs);
          return;
        }
        let G = new Date().valueOf() - this.lastActivityTimestamp.valueOf();
        if (G >= this.idleTimeoutMs) {
          this.trace("Idle timer triggered after " + this.idleTimeoutMs + "ms of inactivity");
          this.enterIdle();
        } else {
          this.startIdleTimeout(this.idleTimeoutMs - G);
        }
      }, A);
      if ((Q = (B = this.idleTimer).unref) !== null && Q !== undefined) {
        Q.call(B);
      }
    }
    maybeStartIdleTimer() {
      if (this.connectivityState !== XE.ConnectivityState.SHUTDOWN && !this.idleTimer) {
        this.startIdleTimeout(this.idleTimeoutMs);
      }
    }
    onCallStart() {
      if (this.channelzEnabled) {
        this.channelzInfoTracker.callTracker.addCallStarted();
      }
      this.callCount += 1;
    }
    onCallEnd(A) {
      if (this.channelzEnabled) {
        if (A.code === Fv.Status.OK) {
          this.channelzInfoTracker.callTracker.addCallSucceeded();
        } else {
          this.channelzInfoTracker.callTracker.addCallFailed();
        }
      }
      this.callCount -= 1;
      this.lastActivityTimestamp = new Date();
      this.maybeStartIdleTimer();
    }
    createLoadBalancingCall(A, B, Q, Z, G) {
      let Y = Mq0.getNextCallNumber();
      this.trace("createLoadBalancingCall [" + Y + "] method=\"" + B + "\"");
      return new jG5.LoadBalancingCall(this, A, B, Q, Z, G, Y);
    }
    createRetryingCall(A, B, Q, Z, G) {
      let Y = Mq0.getNextCallNumber();
      this.trace("createRetryingCall [" + Y + "] method=\"" + B + "\"");
      return new Oq0.RetryingCall(this, A, B, Q, Z, G, Y, this.retryBufferTracker, hv1.get(this.getTarget()));
    }
    createResolvingCall(A, B, Q, Z, G) {
      let Y = Mq0.getNextCallNumber();
      this.trace("createResolvingCall [" + Y + "] method=\"" + A + "\", deadline=" + yG5.deadlineToString(B));
      let I = {
        deadline: B,
        flags: G ?? Fv.Propagate.DEFAULTS,
        host: Q ?? this.defaultAuthority,
        parentCall: Z
      };
      let W = new kG5.ResolvingCall(this, A, I, this.filterStackFactory.clone(), Y);
      this.onCallStart();
      W.addStatusWatcher(J => {
        this.onCallEnd(J);
      });
      return W;
    }
    close() {
      var A;
      this.resolvingLoadBalancer.destroy();
      this.updateState(XE.ConnectivityState.SHUTDOWN);
      this.currentPicker = new sLB();
      for (let B of this.configSelectionQueue) {
        B.cancelWithStatus(Fv.Status.UNAVAILABLE, "Channel closed before call started");
      }
      this.configSelectionQueue = [];
      for (let B of this.pickQueue) {
        B.cancelWithStatus(Fv.Status.UNAVAILABLE, "Channel closed before call started");
      }
      this.pickQueue = [];
      if (this.callRefTimer) {
        clearInterval(this.callRefTimer);
      }
      if (this.idleTimer) {
        clearTimeout(this.idleTimer);
      }
      if (this.channelzEnabled) {
        DY1.unregisterChannelzRef(this.channelzRef);
      }
      this.subchannelPool.unrefUnusedSubchannels();
      if ((A = this.configSelector) !== null && A !== undefined) {
        A.unref();
      }
      this.configSelector = null;
    }
    getTarget() {
      return fv1.uriToString(this.target);
    }
    getConnectivityState(A) {
      let B = this.connectivityState;
      if (A) {
        this.resolvingLoadBalancer.exitIdle();
        this.lastActivityTimestamp = new Date();
        this.maybeStartIdleTimer();
      }
      return B;
    }
    watchConnectivityState(A, B, Q) {
      if (this.connectivityState === XE.ConnectivityState.SHUTDOWN) {
        throw new Error("Channel has been shut down");
      }
      let Z = null;
      if (B !== Infinity) {
        let Y = B instanceof Date ? B : new Date(B);
        let I = new Date();
        if (B === -Infinity || Y <= I) {
          process.nextTick(Q, new Error("Deadline passed without connectivity state change"));
          return;
        }
        Z = setTimeout(() => {
          this.removeConnectivityStateWatcher(G);
          Q(new Error("Deadline passed without connectivity state change"));
        }, Y.getTime() - I.getTime());
      }
      let G = {
        currentState: A,
        callback: Q,
        timer: Z
      };
      this.connectivityStateWatchers.push(G);
    }
    getChannelzRef() {
      return this.channelzRef;
    }
    createCall(A, B, Q, Z, G) {
      if (typeof A !== "string") {
        throw new TypeError("Channel#createCall: method must be a string");
      }
      if (typeof B !== "number" && !(B instanceof Date)) {
        throw new TypeError("Channel#createCall: deadline must be a number or Date");
      }
      if (this.connectivityState === XE.ConnectivityState.SHUTDOWN) {
        throw new Error("Channel has been shut down");
      }
      return this.createResolvingCall(A, B, Q, Z, G);
    }
    getOptions() {
      return this.options;
    }
  }