p$B => {
  Object.defineProperty(p$B, "__esModule", {
    value: true
  });
  p$B.ClientDuplexStreamImpl = p$B.ClientWritableStreamImpl = p$B.ClientReadableStreamImpl = p$B.ClientUnaryCallImpl = undefined;
  p$B.callErrorFromStatus = B55;
  var A55 = X1("events");
  var Zw0 = X1("stream");
  var iG1 = d6();
  function B55(A, B) {
    let Q = `${A.code} ${iG1.Status[A.code]}: ${A.details}`;
    let G = `${new Error(Q).stack}
for call at
${B}`;
    return Object.assign(new Error(Q), A, {
      stack: G
    });
  }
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
  p$B.ClientUnaryCallImpl = m$B;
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
  p$B.ClientReadableStreamImpl = d$B;
  class c$B extends Zw0.Writable {
    constructor(A) {
      super({
        objectMode: true
      });
      this.serialize = A;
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
    _write(A, B, Q) {
      var Z;
      let G = {
        callback: Q
      };
      let Y = Number(B);
      if (!Number.isNaN(Y)) {
        G.flags = Y;
      }
      if ((Z = this.call) !== null && Z !== undefined) {
        Z.sendMessageWithContext(G, A);
      }
    }
    _final(A) {
      var B;
      if ((B = this.call) !== null && B !== undefined) {
        B.halfClose();
      }
      A();
    }
  }
  p$B.ClientWritableStreamImpl = c$B;
  class l$B extends Zw0.Duplex {
    constructor(A, B) {
      super({
        objectMode: true
      });
      this.serialize = A;
      this.deserialize = B;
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
    _write(A, B, Q) {
      var Z;
      let G = {
        callback: Q
      };
      let Y = Number(B);
      if (!Number.isNaN(Y)) {
        G.flags = Y;
      }
      if ((Z = this.call) !== null && Z !== undefined) {
        Z.sendMessageWithContext(G, A);
      }
    }
    _final(A) {
      var B;
      if ((B = this.call) !== null && B !== undefined) {
        B.halfClose();
      }
      A();
    }
  }
  p$B.ClientDuplexStreamImpl = l$B;
}