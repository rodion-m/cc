XMB => {
  Object.defineProperty(XMB, "__esModule", {
    value: true
  });
  XMB.ServerDuplexStreamImpl = XMB.ServerWritableStreamImpl = XMB.ServerReadableStreamImpl = XMB.ServerUnaryCallImpl = undefined;
  XMB.serverErrorToStatus = jq0;
  var dG5 = X1("events");
  var Pq0 = X1("stream");
  var Sq0 = d6();
  var GMB = CF();
  function jq0(A, B) {
    let Z = {
      code: Sq0.Status.UNKNOWN,
      details: "message" in A ? A.message : "Unknown Error",
      metadata: B ?? A.metadata ?? null
    };
    if ("code" in A && typeof A.code === "number" && Number.isInteger(A.code)) {
      Z.code = A.code;
      if ("details" in A && typeof A.details === "string") {
        Z.details = A.details;
      }
    }
    return Z;
  }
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
  XMB.ServerUnaryCallImpl = YMB;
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
  XMB.ServerReadableStreamImpl = IMB;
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
  XMB.ServerWritableStreamImpl = WMB;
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
  XMB.ServerDuplexStreamImpl = JMB;
}