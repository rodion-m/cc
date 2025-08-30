UOB => {
  Object.defineProperty(UOB, "__esModule", {
    value: true
  });
  UOB.RoundRobinLoadBalancer = undefined;
  UOB.setup = CI5;
  var DOB = dm();
  var RV = ZE();
  var eq0 = Bv();
  var KI5 = I3();
  var HI5 = d6();
  var HOB = GE();
  var zI5 = cv1();
  var DI5 = "round_robin";
  function zOB(A) {
    KI5.trace(HI5.LogVerbosity.DEBUG, DI5, A);
  }
  var nv1 = "round_robin";
  class AN0 {
    getLoadBalancerName() {
      return nv1;
    }
    constructor() {}
    toJsonObject() {
      return {
        [nv1]: {}
      };
    }
    static createFromJson(A) {
      return new AN0();
    }
  }
  class COB {
    constructor(A, B = 0) {
      this.children = A;
      this.nextIndex = B;
    }
    pick(A) {
      let B = this.children[this.nextIndex].picker;
      this.nextIndex = (this.nextIndex + 1) % this.children.length;
      return B.pick(A);
    }
    peekNextEndpoint() {
      return this.children[this.nextIndex].endpoint;
    }
  }
  class BN0 {
    constructor(A) {
      this.channelControlHelper = A;
      this.children = [];
      this.currentState = RV.ConnectivityState.IDLE;
      this.currentReadyPicker = null;
      this.updatesPaused = false;
      this.lastError = null;
      this.childChannelControlHelper = DOB.createChildChannelControlHelper(A, {
        updateState: (B, Q, Z) => {
          if (this.currentState === RV.ConnectivityState.READY && B !== RV.ConnectivityState.READY) {
            this.channelControlHelper.requestReresolution();
          }
          if (Z) {
            this.lastError = Z;
          }
          this.calculateAndUpdateState();
        }
      });
    }
    countChildrenWithState(A) {
      return this.children.filter(B => B.getConnectivityState() === A).length;
    }
    calculateAndUpdateState() {
      if (this.updatesPaused) {
        return;
      }
      if (this.countChildrenWithState(RV.ConnectivityState.READY) > 0) {
        let A = this.children.filter(Q => Q.getConnectivityState() === RV.ConnectivityState.READY);
        let B = 0;
        if (this.currentReadyPicker !== null) {
          let Q = this.currentReadyPicker.peekNextEndpoint();
          B = A.findIndex(Z => HOB.endpointEqual(Z.getEndpoint(), Q));
          if (B < 0) {
            B = 0;
          }
        }
        this.updateState(RV.ConnectivityState.READY, new COB(A.map(Q => ({
          endpoint: Q.getEndpoint(),
          picker: Q.getPicker()
        })), B), null);
      } else if (this.countChildrenWithState(RV.ConnectivityState.CONNECTING) > 0) {
        this.updateState(RV.ConnectivityState.CONNECTING, new eq0.QueuePicker(this), null);
      } else if (this.countChildrenWithState(RV.ConnectivityState.TRANSIENT_FAILURE) > 0) {
        let A = `round_robin: No connection established. Last error: ${this.lastError}`;
        this.updateState(RV.ConnectivityState.TRANSIENT_FAILURE, new eq0.UnavailablePicker({
          details: A
        }), A);
      } else {
        this.updateState(RV.ConnectivityState.IDLE, new eq0.QueuePicker(this), null);
      }
      for (let A of this.children) {
        if (A.getConnectivityState() === RV.ConnectivityState.IDLE) {
          A.exitIdle();
        }
      }
    }
    updateState(A, B, Q) {
      zOB(RV.ConnectivityState[this.currentState] + " -> " + RV.ConnectivityState[A]);
      if (A === RV.ConnectivityState.READY) {
        this.currentReadyPicker = B;
      } else {
        this.currentReadyPicker = null;
      }
      this.currentState = A;
      this.channelControlHelper.updateState(A, B, Q);
    }
    resetSubchannelList() {
      for (let A of this.children) {
        A.destroy();
      }
    }
    updateAddressList(A, B, Q) {
      this.resetSubchannelList();
      zOB("Connect to endpoint list " + A.map(HOB.endpointToString));
      this.updatesPaused = true;
      this.children = A.map(Z => new zI5.LeafLoadBalancer(Z, this.childChannelControlHelper, Q));
      for (let Z of this.children) {
        Z.startConnecting();
      }
      this.updatesPaused = false;
      this.calculateAndUpdateState();
    }
    exitIdle() {}
    resetBackoff() {}
    destroy() {
      this.resetSubchannelList();
    }
    getTypeName() {
      return nv1;
    }
  }
  UOB.RoundRobinLoadBalancer = BN0;
  function CI5() {
    DOB.registerLoadBalancerType(nv1, BN0, AN0);
  }
}