class m$B extends A55.EventEmitter {
    constructor() {
      super();
    }
    cancel() {
      var A;
      if ((A = this.call) !== null && A !== undefined) {
        A.cancelWithStatus(iG1.Status.CANCELLED, "Cancelled on client");
      }
    }
    getPeer() {
      var A;
      return ((A = this.call) === null || A === undefined ? undefined : A.getPeer()) ?? "unknown";
    }
  }