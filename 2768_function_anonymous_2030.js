pLB => {
  Object.defineProperty(pLB, "__esModule", {
    value: true
  });
  pLB.BaseSubchannelWrapper = undefined;
  class lLB {
    constructor(A) {
      this.child = A;
      this.healthy = true;
      this.healthListeners = new Set();
      A.addHealthStateWatcher(B => {
        if (this.healthy) {
          this.updateHealthListeners();
        }
      });
    }
    updateHealthListeners() {
      for (let A of this.healthListeners) {
        A(this.isHealthy());
      }
    }
    getConnectivityState() {
      return this.child.getConnectivityState();
    }
    addConnectivityStateListener(A) {
      this.child.addConnectivityStateListener(A);
    }
    removeConnectivityStateListener(A) {
      this.child.removeConnectivityStateListener(A);
    }
    startConnecting() {
      this.child.startConnecting();
    }
    getAddress() {
      return this.child.getAddress();
    }
    throttleKeepalive(A) {
      this.child.throttleKeepalive(A);
    }
    ref() {
      this.child.ref();
    }
    unref() {
      this.child.unref();
    }
    getChannelzRef() {
      return this.child.getChannelzRef();
    }
    isHealthy() {
      return this.healthy && this.child.isHealthy();
    }
    addHealthStateWatcher(A) {
      this.healthListeners.add(A);
    }
    removeHealthStateWatcher(A) {
      this.healthListeners.delete(A);
    }
    setHealthy(A) {
      if (A !== this.healthy) {
        this.healthy = A;
        if (this.child.isHealthy()) {
          this.updateHealthListeners();
        }
      }
    }
    getRealSubchannel() {
      return this.child.getRealSubchannel();
    }
    realSubchannelEquals(A) {
      return this.getRealSubchannel() === A.getRealSubchannel();
    }
    getCallCredentials() {
      return this.child.getCallCredentials();
    }
  }
  pLB.BaseSubchannelWrapper = lLB;
}