UDB => {
  Object.defineProperty(UDB, "__esModule", {
    value: true
  });
  UDB.createOtlpExportDelegate = undefined;
  var bm = g7();
  var DDB = Ex1();
  var $25 = zDB();
  var w25 = F9();
  class CDB {
    _transport;
    _serializer;
    _responseHandler;
    _promiseQueue;
    _timeout;
    _diagLogger;
    constructor(A, B, Q, Z, G) {
      this._transport = A;
      this._serializer = B;
      this._responseHandler = Q;
      this._promiseQueue = Z;
      this._timeout = G;
      this._diagLogger = w25.diag.createComponentLogger({
        namespace: "OTLPExportDelegate"
      });
    }
    export(A, B) {
      this._diagLogger.debug("items to be sent", A);
      if (this._promiseQueue.hasReachedLimit()) {
        B({
          code: bm.ExportResultCode.FAILED,
          error: new Error("Concurrent export limit reached")
        });
        return;
      }
      let Q = this._serializer.serializeRequest(A);
      if (Q == null) {
        B({
          code: bm.ExportResultCode.FAILED,
          error: new Error("Nothing to send")
        });
        return;
      }
      this._promiseQueue.pushPromise(this._transport.send(Q, this._timeout).then(Z => {
        if (Z.status === "success") {
          if (Z.data != null) {
            try {
              this._responseHandler.handleResponse(this._serializer.deserializeResponse(Z.data));
            } catch (G) {
              this._diagLogger.warn("Export succeeded but could not deserialize response - is the response specification compliant?", G, Z.data);
            }
          }
          B({
            code: bm.ExportResultCode.SUCCESS
          });
          return;
        } else if (Z.status === "failure" && Z.error) {
          B({
            code: bm.ExportResultCode.FAILED,
            error: Z.error
          });
          return;
        } else if (Z.status === "retryable") {
          B({
            code: bm.ExportResultCode.FAILED,
            error: new DDB.OTLPExporterError("Export failed with retryable status")
          });
        } else {
          B({
            code: bm.ExportResultCode.FAILED,
            error: new DDB.OTLPExporterError("Export failed with unknown error")
          });
        }
      }, Z => B({
        code: bm.ExportResultCode.FAILED,
        error: Z
      })));
    }
    forceFlush() {
      return this._promiseQueue.awaitAll();
    }
    async shutdown() {
      this._diagLogger.debug("shutdown started");
      await this.forceFlush();
      this._transport.shutdown();
    }
  }
  function q25(A, B) {
    return new CDB(A.transport, A.serializer, $25.createLoggingPartialSuccessResponseHandler(), A.promiseHandler, B.timeout);
  }
  UDB.createOtlpExportDelegate = q25;
}