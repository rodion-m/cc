cUB => {
  Object.defineProperty(cUB, "__esModule", {
    value: true
  });
  cUB.createOtlpHttpExportDelegate = undefined;
  var SQ5 = oE0();
  var jQ5 = fUB();
  var yQ5 = rE0();
  var kQ5 = dUB();
  function _Q5(A, B) {
    return SQ5.createOtlpExportDelegate({
      transport: kQ5.createRetryingTransport({
        transport: jQ5.createHttpExporterTransport(A)
      }),
      serializer: B,
      promiseHandler: yQ5.createBoundedQueueExportPromiseHandler(A)
    }, {
      timeout: A.timeoutMillis
    });
  }
  cUB.createOtlpHttpExportDelegate = _Q5;
}