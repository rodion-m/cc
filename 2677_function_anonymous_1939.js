BEB => {
  Object.defineProperty(BEB, "__esModule", {
    value: true
  });
  BEB.getHttpConfigurationDefaults = BEB.mergeOtlpHttpConfigurationWithDefaults = undefined;
  var AEB = yG1();
  var gQ5 = eUB();
  function uQ5(A, B, Q) {
    let Z = {
      ...Q()
    };
    let G = {};
    return () => {
      if (B != null) {
        Object.assign(G, B());
      }
      if (A != null) {
        Object.assign(G, A());
      }
      return Object.assign(G, Z);
    };
  }
  function mQ5(A) {
    if (A == null) {
      return;
    }
    try {
      new URL(A);
      return A;
    } catch (B) {
      throw new Error(`Configuration: Could not parse user-provided export URL: '${A}'`);
    }
  }
  function dQ5(A, B, Q) {
    return {
      ...AEB.mergeOtlpSharedConfigurationWithDefaults(A, B, Q),
      headers: uQ5(gQ5.validateAndNormalizeHeaders(A.headers), B.headers, Q.headers),
      url: mQ5(A.url) ?? B.url ?? Q.url,
      agentOptions: A.agentOptions ?? B.agentOptions ?? Q.agentOptions
    };
  }
  BEB.mergeOtlpHttpConfigurationWithDefaults = dQ5;
  function cQ5(A, B) {
    return {
      ...AEB.getSharedConfigurationDefaults(),
      headers: () => A,
      url: "http://localhost:4318/" + B,
      agentOptions: {
        keepAlive: true
      }
    };
  }
  BEB.getHttpConfigurationDefaults = cQ5;
}