fRB => {
  Object.defineProperty(fRB, "__esModule", {
    value: true
  });
  fRB.NoopLogRecordProcessor = undefined;
  class bRB {
    forceFlush() {
      return Promise.resolve();
    }
    onEmit(A, B) {}
    shutdown() {
      return Promise.resolve();
    }
  }
  fRB.NoopLogRecordProcessor = bRB;
}