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