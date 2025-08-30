_RB => {
  Object.defineProperty(_RB, "__esModule", {
    value: true
  });
  _RB.MultiLogRecordProcessor = undefined;
  var UJ5 = g7();
  class kRB {
    processors;
    forceFlushTimeoutMillis;
    constructor(A, B) {
      this.processors = A;
      this.forceFlushTimeoutMillis = B;
    }
    async forceFlush() {
      let A = this.forceFlushTimeoutMillis;
      await Promise.all(this.processors.map(B => UJ5.callWithTimeout(B.forceFlush(), A)));
    }
    onEmit(A, B) {
      this.processors.forEach(Q => Q.onEmit(A, B));
    }
    async shutdown() {
      await Promise.all(this.processors.map(A => A.shutdown()));
    }
  }
  _RB.MultiLogRecordProcessor = kRB;
}