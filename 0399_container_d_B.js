class d$B extends Zw0.Readable {
    constructor(A) {
      super({
        objectMode: true
      });
      this.deserialize = A;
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
    _read(A) {
      var B;
      if ((B = this.call) !== null && B !== undefined) {
        B.startRead();
      }
    }
  }