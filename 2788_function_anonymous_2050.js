lOB => {
  Object.defineProperty(lOB, "__esModule", {
    value: true
  });
  lOB.getOtlpGrpcDefaultConfiguration = lOB.mergeOtlpGrpcConfigurationWithDefaults = lOB.validateAndNormalizeUrl = undefined;
  var dOB = fm();
  var NY1 = qY1();
  var qW5 = gOB();
  var NW5 = X1("url");
  var uOB = F9();
  function cOB(A) {
    A = A.trim();
    if (!A.match(/^([\w]{1,8}):\/\//)) {
      A = `https://${A}`;
    }
    let Q = new NW5.URL(A);
    if (Q.protocol === "unix:") {
      return A;
    }
    if (Q.pathname && Q.pathname !== "/") {
      uOB.diag.warn("URL path should not be set when using grpc, the path part of the URL will be ignored.");
    }
    if (Q.protocol !== "" && !Q.protocol?.match(/^(http)s?:$/)) {
      uOB.diag.warn("URL protocol should be http(s)://. Using http://.");
    }
    return Q.host;
  }
  lOB.validateAndNormalizeUrl = cOB;
  function mOB(A, B) {
    for (let [Q, Z] of Object.entries(B.getMap())) {
      if (A.get(Q).length < 1) {
        A.set(Q, Z);
      }
    }
  }
  function LW5(A, B, Q) {
    let Z = A.url ?? B.url ?? Q.url;
    return {
      ...dOB.mergeOtlpSharedConfigurationWithDefaults(A, B, Q),
      metadata: () => {
        let G = Q.metadata();
        mOB(G, A.metadata?.().clone() ?? NY1.createEmptyMetadata());
        mOB(G, B.metadata?.() ?? NY1.createEmptyMetadata());
        return G;
      },
      url: cOB(Z),
      credentials: A.credentials ?? B.credentials?.(Z) ?? Q.credentials(Z)
    };
  }
  lOB.mergeOtlpGrpcConfigurationWithDefaults = LW5;
  function MW5() {
    return {
      ...dOB.getSharedConfigurationDefaults(),
      metadata: () => {
        let A = NY1.createEmptyMetadata();
        A.set("User-Agent", `OTel-OTLP-Exporter-JavaScript/${qW5.VERSION}`);
        return A;
      },
      url: "http://localhost:4317",
      credentials: A => {
        if (A.startsWith("http://")) {
          return () => NY1.createInsecureCredentials();
        } else {
          return () => NY1.createSslCredentials();
        }
      }
    };
  }
  lOB.getOtlpGrpcDefaultConfiguration = MW5;
}