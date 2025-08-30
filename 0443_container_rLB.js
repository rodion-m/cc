class rLB {
    constructor(A) {
      this.target = A;
      this.trace = new DY1.ChannelzTrace();
      this.callTracker = new DY1.ChannelzCallTracker();
      this.childrenTracker = new DY1.ChannelzChildrenTracker();
      this.state = XE.ConnectivityState.IDLE;
    }
    getChannelzInfoCallback() {
      return () => {
        return {
          target: this.target,
          state: this.state,
          trace: this.trace,
          callTracker: this.callTracker,
          children: this.childrenTracker.getChildLists()
        };
      };
    }
  }