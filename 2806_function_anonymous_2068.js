BTB => {
  Object.defineProperty(BTB, "__esModule", {
    value: true
  });
  BTB.SimpleLogRecordProcessor = undefined;
  var h11 = g7();
  class ATB {
    _exporter;
    _shutdownOnce;
    _unresolvedExports;
    constructor(A) {
      this._exporter = A;
      this._shutdownOnce = new h11.BindOnceFuture(this._shutdown, this);
      this._unresolvedExports = new Set();
    }
    onEmit(A) {
      if (this._shutdownOnce.isCalled) {
        return;
      }
      let B = () => h11.internal._export(this._exporter, [A]).then(Q => {
        if (Q.code !== h11.ExportResultCode.SUCCESS) {
          h11.globalErrorHandler(Q.error ?? new Error(`SimpleLogRecordProcessor: log record export failed (status ${Q})`));
        }
      }).catch(h11.globalErrorHandler);
      if (A.resource.asyncAttributesPending) {
        let Q = A.resource.waitForAsyncAttributes?.().then(() => {
          this._unresolvedExports.delete(Q);
          return B();
        }, h11.globalErrorHandler);
        if (Q != null) {
          this._unresolvedExports.add(Q);
        }
      } else {
        B();
      }
    }
    async forceFlush() {
      await Promise.all(Array.from(this._unresolvedExports));
    }
    shutdown() {
      return this._shutdownOnce.call();
    }
    _shutdown() {
      return this._exporter.shutdown();
    }
  }
  BTB.SimpleLogRecordProcessor = ATB;
}