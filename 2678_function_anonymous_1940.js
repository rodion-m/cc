GEB => {
  Object.defineProperty(GEB, "__esModule", {
    value: true
  });
  GEB.getHttpConfigurationFromEnvironment = undefined;
  var jx1 = g7();
  var _$0 = F9();
  var pQ5 = k$0();
  var iQ5 = yG1();
  function nQ5(A) {
    let B = process.env[`OTEL_EXPORTER_OTLP_${A}_HEADERS`]?.trim();
    let Q = process.env.OTEL_EXPORTER_OTLP_HEADERS?.trim();
    let Z = jx1.parseKeyPairsIntoRecord(B);
    let G = jx1.parseKeyPairsIntoRecord(Q);
    if (Object.keys(Z).length === 0 && Object.keys(G).length === 0) {
      return;
    }
    return Object.assign({}, jx1.parseKeyPairsIntoRecord(Q), jx1.parseKeyPairsIntoRecord(B));
  }
  function aQ5(A) {
    try {
      return new URL(A).toString();
    } catch {
      _$0.diag.warn(`Configuration: Could not parse environment-provided export URL: '${A}', falling back to undefined`);
      return;
    }
  }
  function sQ5(A, B) {
    try {
      new URL(A);
    } catch {
      _$0.diag.warn(`Configuration: Could not parse environment-provided export URL: '${A}', falling back to undefined`);
      return;
    }
    if (!A.endsWith("/")) {
      A = A + "/";
    }
    A += B;
    try {
      new URL(A);
    } catch {
      _$0.diag.warn(`Configuration: Provided URL appended with '${B}' is not a valid URL, using 'undefined' instead of '${A}'`);
      return;
    }
    return A;
  }
  function rQ5(A) {
    let B = process.env.OTEL_EXPORTER_OTLP_ENDPOINT?.trim();
    if (B == null || B === "") {
      return;
    }
    return sQ5(B, A);
  }
  function oQ5(A) {
    let B = process.env[`OTEL_EXPORTER_OTLP_${A}_ENDPOINT`]?.trim();
    if (B == null || B === "") {
      return;
    }
    return aQ5(B);
  }
  function tQ5(A, B) {
    return {
      ...pQ5.getSharedConfigurationFromEnvironment(A),
      url: oQ5(A) ?? rQ5(B),
      headers: iQ5.wrapStaticHeadersInFunction(nQ5(A))
    };
  }
  GEB.getHttpConfigurationFromEnvironment = tQ5;
}