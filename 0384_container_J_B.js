class J$B {
    constructor(A, B) {
      this.loadBalancer = A;
      this.childPicker = B;
      this.calledExitIdle = false;
    }
    pick(A) {
      if (!this.calledExitIdle) {
        process.nextTick(() => {
          this.loadBalancer.exitIdle();
        });
        this.calledExitIdle = true;
      }
      if (this.childPicker) {
        return this.childPicker.pick(A);
      } else {
        return {
          pickResultType: lx1.QUEUE,
          subchannel: null,
          status: null,
          onCallStarted: null,
          onCallEnded: null
        };
      }
    }
  }