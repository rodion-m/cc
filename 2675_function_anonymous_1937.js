sUB => {
  Object.defineProperty(sUB, "__esModule", {
    value: true
  });
  sUB.getSharedConfigurationFromEnvironment = undefined;
  var aUB = F9();
  function iUB(A) {
    let B = process.env[A]?.trim();
    if (B != null && B !== "") {
      let Q = Number(B);
      if (Number.isFinite(Q) && Q > 0) {
        return Q;
      }
      aUB.diag.warn(`Configuration: ${A} is invalid, expected number greater than 0 (actual: ${B})`);
    }
    return;
  }
  function xQ5(A) {
    let B = iUB(`OTEL_EXPORTER_OTLP_${A}_TIMEOUT`);
    let Q = iUB("OTEL_EXPORTER_OTLP_TIMEOUT");
    return B ?? Q;
  }
  function nUB(A) {
    let B = process.env[A]?.trim();
    if (B === "") {
      return;
    }
    if (B == null || B === "none" || B === "gzip") {
      return B;
    }
    aUB.diag.warn(`Configuration: ${A} is invalid, expected 'none' or 'gzip' (actual: '${B}')`);
    return;
  }
  function vQ5(A) {
    let B = nUB(`OTEL_EXPORTER_OTLP_${A}_COMPRESSION`);
    let Q = nUB("OTEL_EXPORTER_OTLP_COMPRESSION");
    return B ?? Q;
  }
  function bQ5(A) {
    return {
      timeoutMillis: xQ5(A),
      compression: vQ5(A)
    };
  }
  sUB.getSharedConfigurationFromEnvironment = bQ5;
}