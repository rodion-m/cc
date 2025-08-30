E$B => {
  Object.defineProperty(E$B, "__esModule", {
    value: true
  });
  E$B.ResolvingLoadBalancer = undefined;
  var N65 = dm();
  var L65 = Aw0();
  var HH = ZE();
  var M65 = yM();
  var cG1 = Bv();
  var O65 = dG1();
  var Bw0 = d6();
  var R65 = CF();
  var T65 = I3();
  var P65 = d6();
  var S65 = KH();
  var j65 = ix1();
  var y65 = "resolving_load_balancer";
  function C$B(A) {
    T65.trace(P65.LogVerbosity.DEBUG, y65, A);
  }
  var k65 = ["SERVICE_AND_METHOD", "SERVICE", "EMPTY"];
  function _65(A, B, Q, Z) {
    for (let G of Q.name) {
      switch (Z) {
        case "EMPTY":
          if (!G.service && !G.method) {
            return true;
          }
          break;
        case "SERVICE":
          if (G.service === A && !G.method) {
            return true;
          }
          break;
        case "SERVICE_AND_METHOD":
          if (G.service === A && G.method === B) {
            return true;
          }
      }
    }
    return false;
  }
  function x65(A, B, Q, Z) {
    for (let G of Q) {
      if (_65(A, B, G, Z)) {
        return G;
      }
    }
    return null;
  }
  function v65(A) {
    return {
      invoke(B, Q) {
        let Y = B.split("/").filter(J => J.length > 0);
        let I = Y[0] ?? "";
        let W = Y[1] ?? "";
        if (A && A.methodConfig) {
          for (let J of k65) {
            let X = x65(I, W, A.methodConfig, J);
            if (X) {
              return {
                methodConfig: X,
                pickInformation: {},
                status: Bw0.Status.OK,
                dynamicFilterFactories: []
              };
            }
          }
        }
        return {
          methodConfig: {
            name: []
          },
          pickInformation: {},
          status: Bw0.Status.OK,
          dynamicFilterFactories: []
        };
      },
      unref() {}
    };
  }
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
  E$B.ResolvingLoadBalancer = U$B;
}