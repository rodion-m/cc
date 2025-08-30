class IMB extends Pq0.Readable {
    constructor(A, B, Q) {
      super({
        objectMode: true
      });
      this.path = A;
      this.call = B;
      this.metadata = Q;
      this.cancelled = false;
    }
    _read(A) {
      this.call.startRead();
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