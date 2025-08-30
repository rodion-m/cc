class YMB extends dG5.EventEmitter {
    constructor(A, B, Q, Z) {
      super();
      this.path = A;
      this.call = B;
      this.metadata = Q;
      this.request = Z;
      this.cancelled = false;
    }
    getPeer() {
      return this.call.getPeer();
    }
    sendMetadata(A) {
      this.call.sendMetadata(A);
    }
    getDeadline() {
      return this.call.getDeadline();
    }
    getPath() {
      return this.path;
    }
    getHost() {
      return this.call.getHost();
    }
  }