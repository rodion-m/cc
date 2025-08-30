JEB => {
  Object.defineProperty(JEB, "__esModule", {
    value: true
  });
  JEB.convertLegacyHttpOptions = undefined;
  var WEB = ZEB();
  var eQ5 = IEB();
  var A95 = F9();
  var B95 = yG1();
  function Q95(A) {
    if (A?.keepAlive != null) {
      if (A.httpAgentOptions != null) {
        if (A.httpAgentOptions.keepAlive == null) {
          A.httpAgentOptions.keepAlive = A.keepAlive;
        }
      } else {
        A.httpAgentOptions = {
          keepAlive: A.keepAlive
        };
      }
    }
    return A.httpAgentOptions;
  }
  function Z95(A, B, Q, Z) {
    if (A.metadata) {
      A95.diag.warn("Metadata cannot be set when using http");
    }
    return WEB.mergeOtlpHttpConfigurationWithDefaults({
      url: A.url,
      headers: B95.wrapStaticHeadersInFunction(A.headers),
      concurrencyLimit: A.concurrencyLimit,
      timeoutMillis: A.timeoutMillis,
      compression: A.compression,
      agentOptions: Q95(A)
    }, eQ5.getHttpConfigurationFromEnvironment(B, Q), WEB.getHttpConfigurationDefaults(Z, Q));
  }
  JEB.convertLegacyHttpOptions = Z95;
}