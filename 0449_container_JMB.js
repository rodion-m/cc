class JMB extends Pq0.Duplex {
    constructor(A, B, Q) {
      super({
        objectMode: true
      });
      this.path = A;
      this.call = B;
      this.metadata = Q;
      this.pendingStatus = {
        code: Sq0.Status.OK,
        details: "OK"
      };
      this.cancelled = false;
      this.trailingMetadata = new GMB.Metadata();
      this.on("error", Z => {
        this.pendingStatus = jq0(Z);
        this.end();
      });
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
    _read(A) {
      this.call.startRead();
    }
    _write(A, B, Q) {
      this.call.sendMessage(A, Q);
    }
    _final(A) {
      A(null);
      this.call.sendStatus(Object.assign(Object.assign({}, this.pendingStatus), {
        metadata: this.pendingStatus.metadata ?? this.trailingMetadata
      }));
    }
    end(A) {
      if (A) {
        this.trailingMetadata = A;
      }
      return super.end();
    }
  }