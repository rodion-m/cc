FTB => {
  Object.defineProperty(FTB, "__esModule", {
    value: true
  });
  FTB.BatchLogRecordProcessorBase = undefined;
  var Zb1 = g7();
  var RJ5 = F9();
  var BS = g7();
  class XTB {
    _exporter;
    _maxExportBatchSize;
    _maxQueueSize;
    _scheduledDelayMillis;
    _exportTimeoutMillis;
    _finishedLogRecords = [];
    _timer;
    _shutdownOnce;
    constructor(A, B) {
      this._exporter = A;
      this._maxExportBatchSize = B?.maxExportBatchSize ?? Zb1.getNumberFromEnv("OTEL_BLRP_MAX_EXPORT_BATCH_SIZE") ?? 512;
      this._maxQueueSize = B?.maxQueueSize ?? Zb1.getNumberFromEnv("OTEL_BLRP_MAX_QUEUE_SIZE") ?? 2048;
      this._scheduledDelayMillis = B?.scheduledDelayMillis ?? Zb1.getNumberFromEnv("OTEL_BLRP_SCHEDULE_DELAY") ?? 5000;
      this._exportTimeoutMillis = B?.exportTimeoutMillis ?? Zb1.getNumberFromEnv("OTEL_BLRP_EXPORT_TIMEOUT") ?? 30000;
      this._shutdownOnce = new BS.BindOnceFuture(this._shutdown, this);
      if (this._maxExportBatchSize > this._maxQueueSize) {
        RJ5.diag.warn("BatchLogRecordProcessor: maxExportBatchSize must be smaller or equal to maxQueueSize, setting maxExportBatchSize to match maxQueueSize");
        this._maxExportBatchSize = this._maxQueueSize;
      }
    }
    onEmit(A) {
      if (this._shutdownOnce.isCalled) {
        return;
      }
      this._addToBuffer(A);
    }
    forceFlush() {
      if (this._shutdownOnce.isCalled) {
        return this._shutdownOnce.promise;
      }
      return this._flushAll();
    }
    shutdown() {
      return this._shutdownOnce.call();
    }
    async _shutdown() {
      this.onShutdown();
      await this._flushAll();
      await this._exporter.shutdown();
    }
    _addToBuffer(A) {
      if (this._finishedLogRecords.length >= this._maxQueueSize) {
        return;
      }
      this._finishedLogRecords.push(A);
      this._maybeStartTimer();
    }
    _flushAll() {
      return new Promise((A, B) => {
        let Q = [];
        let Z = Math.ceil(this._finishedLogRecords.length / this._maxExportBatchSize);
        for (let G = 0; G < Z; G++) {
          Q.push(this._flushOneBatch());
        }
        Promise.all(Q).then(() => {
          A();
        }).catch(B);
      });
    }
    _flushOneBatch() {
      this._clearTimer();
      if (this._finishedLogRecords.length === 0) {
        return Promise.resolve();
      }
      return new Promise((A, B) => {
        BS.callWithTimeout(this._export(this._finishedLogRecords.splice(0, this._maxExportBatchSize)), this._exportTimeoutMillis).then(() => A()).catch(B);
      });
    }
    _maybeStartTimer() {
      if (this._timer !== undefined) {
        return;
      }
      this._timer = setTimeout(() => {
        this._flushOneBatch().then(() => {
          if (this._finishedLogRecords.length > 0) {
            this._clearTimer();
            this._maybeStartTimer();
          }
        }).catch(A => {
          BS.globalErrorHandler(A);
        });
      }, this._scheduledDelayMillis);
      BS.unrefTimer(this._timer);
    }
    _clearTimer() {
      if (this._timer !== undefined) {
        clearTimeout(this._timer);
        this._timer = undefined;
      }
    }
    _export(A) {
      let B = () => BS.internal._export(this._exporter, A).then(Z => {
        if (Z.code !== BS.ExportResultCode.SUCCESS) {
          BS.globalErrorHandler(Z.error ?? new Error(`BatchLogRecordProcessor: log record export failed (status ${Z})`));
        }
      }).catch(BS.globalErrorHandler);
      let Q = A.map(Z => Z.resource).filter(Z => Z.asyncAttributesPending);
      if (Q.length === 0) {
        return B();
      } else {
        return Promise.all(Q.map(Z => Z.waitForAsyncAttributes?.())).then(B, BS.globalErrorHandler);
      }
    }
  }
  FTB.BatchLogRecordProcessorBase = XTB;
}