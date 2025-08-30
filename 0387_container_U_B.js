class U$B {
    constructor(A, B, Q, Z, G) {
      this.target = A;
      this.channelControlHelper = B;
      this.channelOptions = Q;
      this.onSuccessfulResolution = Z;
      this.onFailedResolution = G;
      this.latestChildState = HH.ConnectivityState.IDLE;
      this.latestChildPicker = new cG1.QueuePicker(this);
      this.latestChildErrorMessage = null;
      this.currentState = HH.ConnectivityState.IDLE;
      this.previousServiceConfig = null;
      this.continueResolving = false;
      if (Q["grpc.service_config"]) {
        this.defaultServiceConfig = L65.validateServiceConfig(JSON.parse(Q["grpc.service_config"]));
      } else {
        this.defaultServiceConfig = {
          loadBalancingConfig: [],
          methodConfig: []
        };
      }
      this.updateState(HH.ConnectivityState.IDLE, new cG1.QueuePicker(this), null);
      this.childLoadBalancer = new j65.ChildLoadBalancerHandler({
        createSubchannel: B.createSubchannel.bind(B),
        requestReresolution: () => {
          if (this.backoffTimeout.isRunning()) {
            C$B("requestReresolution delayed by backoff timer until " + this.backoffTimeout.getEndTime().toISOString());
            this.continueResolving = true;
          } else {
            this.updateResolution();
          }
        },
        updateState: (I, W, J) => {
          this.latestChildState = I;
          this.latestChildPicker = W;
          this.latestChildErrorMessage = J;
          this.updateState(I, W, J);
        },
        addChannelzChild: B.addChannelzChild.bind(B),
        removeChannelzChild: B.removeChannelzChild.bind(B)
      });
      this.innerResolver = M65.createResolver(A, {
        onSuccessfulResolution: (I, W, J, X, F) => {
          this.backoffTimeout.stop();
          this.backoffTimeout.reset();
          let K = null;
          if (W === null) {
            if (J === null) {
              this.previousServiceConfig = null;
              K = this.defaultServiceConfig;
            } else if (this.previousServiceConfig === null) {
              this.handleResolutionFailure(J);
            } else {
              K = this.previousServiceConfig;
            }
          } else {
            K = W;
            this.previousServiceConfig = W;
          }
          let H = K?.loadBalancingConfig ?? [];
          let z = N65.selectLbConfigFromList(H, true);
          if (z === null) {
            this.handleResolutionFailure({
              code: Bw0.Status.UNAVAILABLE,
              details: "All load balancer options in service config are not compatible",
              metadata: new R65.Metadata()
            });
            if (X !== null && X !== undefined) {
              X.unref();
            }
            return;
          }
          this.childLoadBalancer.updateAddressList(I, z, Object.assign(Object.assign({}, this.channelOptions), F));
          let D = K ?? this.defaultServiceConfig;
          this.onSuccessfulResolution(D, X ?? v65(D));
        },
        onError: I => {
          this.handleResolutionFailure(I);
        }
      }, Q);
      let Y = {
        initialDelay: Q["grpc.initial_reconnect_backoff_ms"],
        maxDelay: Q["grpc.max_reconnect_backoff_ms"]
      };
      this.backoffTimeout = new O65.BackoffTimeout(() => {
        if (this.continueResolving) {
          this.updateResolution();
          this.continueResolving = false;
        } else {
          this.updateState(this.latestChildState, this.latestChildPicker, this.latestChildErrorMessage);
        }
      }, Y);
      this.backoffTimeout.unref();
    }
    updateResolution() {
      this.innerResolver.updateResolution();
      if (this.currentState === HH.ConnectivityState.IDLE) {
        this.updateState(HH.ConnectivityState.CONNECTING, this.latestChildPicker, this.latestChildErrorMessage);
      }
      this.backoffTimeout.runOnce();
    }
    updateState(A, B, Q) {
      C$B(S65.uriToString(this.target) + " " + HH.ConnectivityState[this.currentState] + " -> " + HH.ConnectivityState[A]);
      if (A === HH.ConnectivityState.IDLE) {
        B = new cG1.QueuePicker(this, B);
      }
      this.currentState = A;
      this.channelControlHelper.updateState(A, B, Q);
    }
    handleResolutionFailure(A) {
      if (this.latestChildState === HH.ConnectivityState.IDLE) {
        this.updateState(HH.ConnectivityState.TRANSIENT_FAILURE, new cG1.UnavailablePicker(A), A.details);
        this.onFailedResolution(A);
      }
    }
    exitIdle() {
      if (this.currentState === HH.ConnectivityState.IDLE || this.currentState === HH.ConnectivityState.TRANSIENT_FAILURE) {
        if (this.backoffTimeout.isRunning()) {
          this.continueResolving = true;
        } else {
          this.updateResolution();
        }
      }
      this.childLoadBalancer.exitIdle();
    }
    updateAddressList(A, B) {
      throw new Error("updateAddressList not supported on ResolvingLoadBalancer");
    }
    resetBackoff() {
      this.backoffTimeout.reset();
      this.childLoadBalancer.resetBackoff();
    }
    destroy() {
      this.childLoadBalancer.destroy();
      this.innerResolver.destroy();
      this.backoffTimeout.reset();
      this.backoffTimeout.stop();
      this.latestChildState = HH.ConnectivityState.IDLE;
      this.latestChildPicker = new cG1.QueuePicker(this);
      this.currentState = HH.ConnectivityState.IDLE;
      this.previousServiceConfig = null;
      this.continueResolving = false;
    }
    getTypeName() {
      return "resolving_load_balancer";
    }
  }