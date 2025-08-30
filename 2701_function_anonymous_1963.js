X$B => {
  Object.defineProperty(X$B, "__esModule", {
    value: true
  });
  X$B.QueuePicker = X$B.UnavailablePicker = X$B.PickResultType = undefined;
  var W65 = CF();
  var J65 = d6();
  var lx1;
  (function (A) {
    A[A.COMPLETE = 0] = "COMPLETE";
    A[A.QUEUE = 1] = "QUEUE";
    A[A.TRANSIENT_FAILURE = 2] = "TRANSIENT_FAILURE";
    A[A.DROP = 3] = "DROP";
  })(lx1 || (X$B.PickResultType = lx1 = {}));
  class W$B {
    constructor(A) {
      this.status = Object.assign({
        code: J65.Status.UNAVAILABLE,
        details: "No connection established",
        metadata: new W65.Metadata()
      }, A);
    }
    pick(A) {
      return {
        pickResultType: lx1.TRANSIENT_FAILURE,
        subchannel: null,
        status: this.status,
        onCallStarted: null,
        onCallEnded: null
      };
    }
  }
  X$B.UnavailablePicker = W$B;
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
  X$B.QueuePicker = J$B;
}