oOB => {
  Object.defineProperty(oOB, "__esModule", {
    value: true
  });
  oOB.getOtlpGrpcConfigurationFromEnv = undefined;
  var nOB = g7();
  var LY1 = qY1();
  var TW5 = I11();
  var PW5 = X1("fs");
  var SW5 = X1("path");
  var sOB = F9();
  function KN0(A, B) {
    if (A != null && A !== "") {
      return A;
    }
    if (B != null && B !== "") {
      return B;
    }
    return;
  }
  function jW5(A) {
    let B = process.env[`OTEL_EXPORTER_OTLP_${A}_HEADERS`]?.trim();
    let Q = process.env.OTEL_EXPORTER_OTLP_HEADERS?.trim();
    let Z = nOB.parseKeyPairsIntoRecord(B);
    let G = nOB.parseKeyPairsIntoRecord(Q);
    if (Object.keys(Z).length === 0 && Object.keys(G).length === 0) {
      return;
    }
    let Y = Object.assign({}, G, Z);
    let I = LY1.createEmptyMetadata();
    for (let [W, J] of Object.entries(Y)) {
      I.set(W, J);
    }
    return I;
  }
  function yW5(A) {
    let B = jW5(A);
    if (B == null) {
      return;
    }
    return () => B;
  }
  function kW5(A) {
    let B = process.env[`OTEL_EXPORTER_OTLP_${A}_ENDPOINT`]?.trim();
    let Q = process.env.OTEL_EXPORTER_OTLP_ENDPOINT?.trim();
    return KN0(B, Q);
  }
  function _W5(A) {
    let B = process.env[`OTEL_EXPORTER_OTLP_${A}_INSECURE`]?.toLowerCase().trim();
    let Q = process.env.OTEL_EXPORTER_OTLP_INSECURE?.toLowerCase().trim();
    return KN0(B, Q) === "true";
  }
  function HN0(A, B, Q) {
    let Z = process.env[A]?.trim();
    let G = process.env[B]?.trim();
    let Y = KN0(Z, G);
    if (Y != null) {
      try {
        return PW5.readFileSync(SW5.resolve(process.cwd(), Y));
      } catch {
        sOB.diag.warn(Q);
        return;
      }
    } else {
      return;
    }
  }
  function xW5(A) {
    return HN0(`OTEL_EXPORTER_OTLP_${A}_CLIENT_CERTIFICATE`, "OTEL_EXPORTER_OTLP_CLIENT_CERTIFICATE", "Failed to read client certificate chain file");
  }
  function vW5(A) {
    return HN0(`OTEL_EXPORTER_OTLP_${A}_CLIENT_KEY`, "OTEL_EXPORTER_OTLP_CLIENT_KEY", "Failed to read client certificate private key file");
  }
  function aOB(A) {
    return HN0(`OTEL_EXPORTER_OTLP_${A}_CERTIFICATE`, "OTEL_EXPORTER_OTLP_CERTIFICATE", "Failed to read root certificate file");
  }
  function rOB(A) {
    let B = vW5(A);
    let Q = xW5(A);
    let Z = aOB(A);
    let G = B != null && Q != null;
    if (Z != null && !G) {
      sOB.diag.warn("Client key and certificate must both be provided, but one was missing - attempting to create credentials from just the root certificate");
      return LY1.createSslCredentials(aOB(A));
    }
    return LY1.createSslCredentials(Z, B, Q);
  }
  function bW5(A) {
    if (_W5(A)) {
      return LY1.createInsecureCredentials();
    }
    return rOB(A);
  }
  function fW5(A) {
    return {
      ...TW5.getSharedConfigurationFromEnvironment(A),
      metadata: yW5(A),
      url: kW5(A),
      credentials: B => {
        if (B.startsWith("http://")) {
          return () => {
            return LY1.createInsecureCredentials();
          };
        } else if (B.startsWith("https://")) {
          return () => {
            return rOB(A);
          };
        }
        return () => {
          return bW5(A);
        };
      }
    };
  }
  oOB.getOtlpGrpcConfigurationFromEnv = fW5;
}