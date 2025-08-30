class aLB extends xG5.BaseSubchannelWrapper {
    constructor(A, B) {
      super(A);
      this.channel = B;
      this.refCount = 0;
      this.subchannelStateListener = (Q, Z, G, Y) => {
        B.throttleKeepalive(Y);
      };
    }
    ref() {
      if (this.refCount === 0) {
        this.child.addConnectivityStateListener(this.subchannelStateListener);
        this.channel.addWrappedSubchannel(this);
      }
      this.child.ref();
      this.refCount += 1;
    }
    unref() {
      this.child.unref();
      this.refCount -= 1;
      if (this.refCount <= 0) {
        this.child.removeConnectivityStateListener(this.subchannelStateListener);
        this.channel.removeWrappedSubchannel(this);
      }
    }
  }