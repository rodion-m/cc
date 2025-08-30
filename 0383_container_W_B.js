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