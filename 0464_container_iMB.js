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