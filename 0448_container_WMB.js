class WMB extends Pq0.Writable {
    constructor(A, B, Q, Z) {
      super({
        objectMode: true
      });
      this.path = A;
      this.call = B;
      this.metadata = Q;
      this.request = Z;
      this.pendingStatus = {
        code: Sq0.Status.OK,
        details: "OK"
      };
      this.cancelled = false;
      this.trailingMetadata = new GMB.Metadata();
      this.on("error", G => {
        this.pendingStatus = jq0(G);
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