$DB => {
  Object.defineProperty($DB, "__esModule", {
    value: true
  });
  $DB.createOtlpNetworkExportDelegate = undefined;
  var N25 = rE0();
  var L25 = oE0();
  function M25(A, B, Q) {
    return L25.createOtlpExportDelegate({
      transport: Q,
      serializer: B,
      promiseHandler: N25.createBoundedQueueExportPromiseHandler(A)
    }, {
      timeout: A.timeoutMillis
    });
  }
  $DB.createOtlpNetworkExportDelegate = M25;
}