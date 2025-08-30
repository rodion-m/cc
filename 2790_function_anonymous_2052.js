BRB => {
  Object.defineProperty(BRB, "__esModule", {
    value: true
  });
  BRB.convertLegacyOtlpGrpcOptions = undefined;
  var hW5 = F9();
  var ARB = iOB();
  var gW5 = qY1();
  var uW5 = eOB();
  function mW5(A, B) {
    if (A.headers) {
      hW5.diag.warn("Headers cannot be set when using grpc");
    }
    let Q = A.credentials;
    return ARB.mergeOtlpGrpcConfigurationWithDefaults({
      url: A.url,
      metadata: () => {
        return A.metadata ?? gW5.createEmptyMetadata();
      },
      compression: A.compression,
      timeoutMillis: A.timeoutMillis,
      concurrencyLimit: A.concurrencyLimit,
      credentials: Q != null ? () => Q : undefined
    }, uW5.getOtlpGrpcConfigurationFromEnv(B), ARB.getOtlpGrpcDefaultConfiguration());
  }
  BRB.convertLegacyOtlpGrpcOptions = mW5;
}