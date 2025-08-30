nMB => {
  Object.defineProperty(nMB, "__esModule", {
    value: true
  });
  nMB.LeafLoadBalancer = nMB.PickFirstLoadBalancer = nMB.PickFirstLoadBalancingConfig = undefined;
  nMB.shuffled = lMB;
  nMB.setup = fY5;
  var pq0 = dm();
  var CI = ZE();
  var tm = Bv();
  var uMB = GE();
  var yY5 = I3();
  var kY5 = d6();
  var mMB = GE();
  var dMB = X1("net");
  var _Y5 = "pick_first";
  function CY1(A) {
    yY5.trace(kY5.LogVerbosity.DEBUG, _Y5, A);
  }
  var UY1 = "pick_first";
  var xY5 = 250;
  class x11 {
    constructor(A) {
      this.shuffleAddressList = A;
    }
    getLoadBalancerName() {
      return UY1;
    }
    toJsonObject() {
      return {
        [UY1]: {
          shuffleAddressList: this.shuffleAddressList
        }
      };
    }
    getShuffleAddressList() {
      return this.shuffleAddressList;
    }
    static createFromJson(A) {
      if ("shuffleAddressList" in A && typeof A.shuffleAddressList !== "boolean") {
        throw new Error("pick_first config field shuffleAddressList must be a boolean if provided");
      }
      return new x11(A.shuffleAddressList === true);
    }
  }
  nMB.PickFirstLoadBalancingConfig = x11;
  class cMB {
    constructor(A) {
      this.subchannel = A;
    }
    pick(A) {
      return {
        pickResultType: tm.PickResultType.COMPLETE,
        subchannel: this.subchannel,
        status: null,
        onCallStarted: null,
        onCallEnded: null
      };
    }
  }
  function lMB(A) {
    let B = A.slice();
    for (let Q = B.length - 1; Q > 1; Q--) {
      let Z = Math.floor(Math.random() * (Q + 1));
      let G = B[Q];
      B[Q] = B[Z];
      B[Z] = G;
    }
    return B;
  }
  function vY5(A) {
    if (A.length === 0) {
      return [];
    }
    let B = [];
    let Q = [];
    let Z = [];
    let G = mMB.isTcpSubchannelAddress(A[0]) && dMB.isIPv6(A[0].host);
    for (let W of A) {
      if (mMB.isTcpSubchannelAddress(W) && dMB.isIPv6(W.host)) {
        Q.push(W);
      } else {
        Z.push(W);
      }
    }
    let Y = G ? Q : Z;
    let I = G ? Z : Q;
    for (let W = 0; W < Math.max(Y.length, I.length); W++) {
      if (W < Y.length) {
        B.push(Y[W]);
      }
      if (W < I.length) {
        B.push(I[W]);
      }
    }
    return B;
  }
  var pMB = "grpc-node.internal.pick-first.report_health_status";
  class dv1 {
    constructor(A) {
      this.channelControlHelper = A;
      this.children = [];
      this.currentState = CI.ConnectivityState.IDLE;
      this.currentSubchannelIndex = 0;
      this.currentPick = null;
      this.subchannelStateListener = (B, Q, Z, G, Y) => {
        this.onSubchannelStateUpdate(B, Q, Z, Y);
      };
      this.pickedSubchannelHealthListener = () => this.calculateAndReportNewState();
      this.stickyTransientFailureMode = false;
      this.reportHealthStatus = false;
      this.lastError = null;
      this.latestAddressList = null;
      this.latestOptions = {};
      this.connectionDelayTimeout = setTimeout(() => {}, 0);
      clearTimeout(this.connectionDelayTimeout);
    }
    allChildrenHaveReportedTF() {
      return this.children.every(A => A.hasReportedTransientFailure);
    }
    resetChildrenReportedTF() {
      this.children.every(A => A.hasReportedTransientFailure = false);
    }
    calculateAndReportNewState() {
      if (this.currentPick) {
        if (this.reportHealthStatus && !this.currentPick.isHealthy()) {
          let B = `Picked subchannel ${this.currentPick.getAddress()} is unhealthy`;
          this.updateState(CI.ConnectivityState.TRANSIENT_FAILURE, new tm.UnavailablePicker({
            details: B
          }), B);
        } else {
          this.updateState(CI.ConnectivityState.READY, new cMB(this.currentPick), null);
        }
      } else if (this.latestAddressList?.length === 0) {
        let B = `No connection established. Last error: ${this.lastError}`;
        this.updateState(CI.ConnectivityState.TRANSIENT_FAILURE, new tm.UnavailablePicker({
          details: B
        }), B);
      } else if (this.children.length === 0) {
        this.updateState(CI.ConnectivityState.IDLE, new tm.QueuePicker(this), null);
      } else if (this.stickyTransientFailureMode) {
        let B = `No connection established. Last error: ${this.lastError}`;
        this.updateState(CI.ConnectivityState.TRANSIENT_FAILURE, new tm.UnavailablePicker({
          details: B
        }), B);
      } else {
        this.updateState(CI.ConnectivityState.CONNECTING, new tm.QueuePicker(this), null);
      }
    }
    requestReresolution() {
      this.channelControlHelper.requestReresolution();
    }
    maybeEnterStickyTransientFailureMode() {
      if (!this.allChildrenHaveReportedTF()) {
        return;
      }
      this.requestReresolution();
      this.resetChildrenReportedTF();
      if (this.stickyTransientFailureMode) {
        this.calculateAndReportNewState();
        return;
      }
      this.stickyTransientFailureMode = true;
      for (let {
        subchannel: A
      } of this.children) {
        A.startConnecting();
      }
      this.calculateAndReportNewState();
    }
    removeCurrentPick() {
      if (this.currentPick !== null) {
        this.currentPick.removeConnectivityStateListener(this.subchannelStateListener);
        this.channelControlHelper.removeChannelzChild(this.currentPick.getChannelzRef());
        this.currentPick.removeHealthStateWatcher(this.pickedSubchannelHealthListener);
        this.currentPick.unref();
        this.currentPick = null;
      }
    }
    onSubchannelStateUpdate(A, B, Q, Z) {
      var G;
      if ((G = this.currentPick) === null || G === undefined ? undefined : G.realSubchannelEquals(A)) {
        if (Q !== CI.ConnectivityState.READY) {
          this.removeCurrentPick();
          this.calculateAndReportNewState();
        }
        return;
      }
      for (let [Y, I] of this.children.entries()) {
        if (A.realSubchannelEquals(I.subchannel)) {
          if (Q === CI.ConnectivityState.READY) {
            this.pickSubchannel(I.subchannel);
          }
          if (Q === CI.ConnectivityState.TRANSIENT_FAILURE) {
            I.hasReportedTransientFailure = true;
            if (Z) {
              this.lastError = Z;
            }
            this.maybeEnterStickyTransientFailureMode();
            if (Y === this.currentSubchannelIndex) {
              this.startNextSubchannelConnecting(Y + 1);
            }
          }
          I.subchannel.startConnecting();
          return;
        }
      }
    }
    startNextSubchannelConnecting(A) {
      clearTimeout(this.connectionDelayTimeout);
      for (let [B, Q] of this.children.entries()) {
        if (B >= A) {
          let Z = Q.subchannel.getConnectivityState();
          if (Z === CI.ConnectivityState.IDLE || Z === CI.ConnectivityState.CONNECTING) {
            this.startConnecting(B);
            return;
          }
        }
      }
      this.maybeEnterStickyTransientFailureMode();
    }
    startConnecting(A) {
      var B;
      var Q;
      clearTimeout(this.connectionDelayTimeout);
      this.currentSubchannelIndex = A;
      if (this.children[A].subchannel.getConnectivityState() === CI.ConnectivityState.IDLE) {
        CY1("Start connecting to subchannel with address " + this.children[A].subchannel.getAddress());
        process.nextTick(() => {
          var Z;
          if ((Z = this.children[A]) !== null && Z !== undefined) {
            Z.subchannel.startConnecting();
          }
        });
      }
      this.connectionDelayTimeout = setTimeout(() => {
        this.startNextSubchannelConnecting(A + 1);
      }, xY5);
      if ((Q = (B = this.connectionDelayTimeout).unref) !== null && Q !== undefined) {
        Q.call(B);
      }
    }
    pickSubchannel(A) {
      CY1("Pick subchannel with address " + A.getAddress());
      this.stickyTransientFailureMode = false;
      A.ref();
      this.channelControlHelper.addChannelzChild(A.getChannelzRef());
      this.removeCurrentPick();
      this.resetSubchannelList();
      A.addConnectivityStateListener(this.subchannelStateListener);
      A.addHealthStateWatcher(this.pickedSubchannelHealthListener);
      this.currentPick = A;
      clearTimeout(this.connectionDelayTimeout);
      this.calculateAndReportNewState();
    }
    updateState(A, B, Q) {
      CY1(CI.ConnectivityState[this.currentState] + " -> " + CI.ConnectivityState[A]);
      this.currentState = A;
      this.channelControlHelper.updateState(A, B, Q);
    }
    resetSubchannelList() {
      for (let A of this.children) {
        A.subchannel.removeConnectivityStateListener(this.subchannelStateListener);
        A.subchannel.unref();
        this.channelControlHelper.removeChannelzChild(A.subchannel.getChannelzRef());
      }
      this.currentSubchannelIndex = 0;
      this.children = [];
    }
    connectToAddressList(A, B) {
      CY1("connectToAddressList([" + A.map(Z => uMB.subchannelAddressToString(Z)) + "])");
      let Q = A.map(Z => ({
        subchannel: this.channelControlHelper.createSubchannel(Z, B),
        hasReportedTransientFailure: false
      }));
      for (let {
        subchannel: Z
      } of Q) {
        if (Z.getConnectivityState() === CI.ConnectivityState.READY) {
          this.pickSubchannel(Z);
          return;
        }
      }
      for (let {
        subchannel: Z
      } of Q) {
        Z.ref();
        this.channelControlHelper.addChannelzChild(Z.getChannelzRef());
      }
      this.resetSubchannelList();
      this.children = Q;
      for (let {
        subchannel: Z
      } of this.children) {
        Z.addConnectivityStateListener(this.subchannelStateListener);
      }
      for (let Z of this.children) {
        if (Z.subchannel.getConnectivityState() === CI.ConnectivityState.TRANSIENT_FAILURE) {
          Z.hasReportedTransientFailure = true;
        }
      }
      this.startNextSubchannelConnecting(0);
      this.calculateAndReportNewState();
    }
    updateAddressList(A, B, Q) {
      if (!(B instanceof x11)) {
        return;
      }
      this.reportHealthStatus = Q[pMB];
      if (B.getShuffleAddressList()) {
        A = lMB(A);
      }
      let Z = [].concat(...A.map(Y => Y.addresses));
      CY1("updateAddressList([" + Z.map(Y => uMB.subchannelAddressToString(Y)) + "])");
      if (Z.length === 0) {
        this.lastError = "No addresses resolved";
      }
      let G = vY5(Z);
      this.latestAddressList = G;
      this.latestOptions = Q;
      this.connectToAddressList(G, Q);
    }
    exitIdle() {
      if (this.currentState === CI.ConnectivityState.IDLE && this.latestAddressList) {
        this.connectToAddressList(this.latestAddressList, this.latestOptions);
      }
    }
    resetBackoff() {}
    destroy() {
      this.resetSubchannelList();
      this.removeCurrentPick();
    }
    getTypeName() {
      return UY1;
    }
  }
  nMB.PickFirstLoadBalancer = dv1;
  var bY5 = new x11(false);
  class iMB {
    constructor(A, B, Q) {
      this.endpoint = A;
      this.options = Q;
      this.latestState = CI.ConnectivityState.IDLE;
      let Z = pq0.createChildChannelControlHelper(B, {
        updateState: (G, Y, I) => {
          this.latestState = G;
          this.latestPicker = Y;
          B.updateState(G, Y, I);
        }
      });
      this.pickFirstBalancer = new dv1(Z);
      this.latestPicker = new tm.QueuePicker(this.pickFirstBalancer);
    }
    startConnecting() {
      this.pickFirstBalancer.updateAddressList([this.endpoint], bY5, Object.assign(Object.assign({}, this.options), {
        [pMB]: true
      }));
    }
    updateEndpoint(A, B) {
      this.options = B;
      this.endpoint = A;
      if (this.latestState !== CI.ConnectivityState.IDLE) {
        this.startConnecting();
      }
    }
    getConnectivityState() {
      return this.latestState;
    }
    getPicker() {
      return this.latestPicker;
    }
    getEndpoint() {
      return this.endpoint;
    }
    exitIdle() {
      this.pickFirstBalancer.exitIdle();
    }
    destroy() {
      this.pickFirstBalancer.destroy();
    }
  }
  nMB.LeafLoadBalancer = iMB;
  function fY5() {
    pq0.registerLoadBalancerType(UY1, dv1, x11);
    pq0.registerDefaultLoadBalancerType(UY1);
  }
}