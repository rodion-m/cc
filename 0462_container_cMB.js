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