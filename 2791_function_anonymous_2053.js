GRB => {
  Object.defineProperty(GRB, "__esModule", {
    value: true
  });
  GRB.createOtlpGrpcExportDelegate = undefined;
  var dW5 = fm();
  var cW5 = qY1();
  function lW5(A, B, Q, Z) {
    return dW5.createOtlpNetworkExportDelegate(A, B, cW5.createOtlpGrpcExporterTransport({
      address: A.url,
      compression: A.compression,
      credentials: A.credentials,
      metadata: A.metadata,
      grpcName: Q,
      grpcPath: Z
    }));
  }
  GRB.createOtlpGrpcExportDelegate = lW5;
}