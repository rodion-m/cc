em0 => {
  Object.defineProperty(em0, "__esModule", {
    value: true
  });
  var ml = EA();
  function fzQ(A, B) {
    if (!B) {
      return A;
    }
    A.sdk = A.sdk || {};
    A.sdk.name = A.sdk.name || B.name;
    A.sdk.version = A.sdk.version || B.version;
    A.sdk.integrations = [...(A.sdk.integrations || []), ...(B.integrations || [])];
    A.sdk.packages = [...(A.sdk.packages || []), ...(B.packages || [])];
    return A;
  }
  function hzQ(A, B, Q, Z) {
    let G = ml.getSdkMetadataForEnvelopeHeader(Q);
    let Y = {
      sent_at: new Date().toISOString(),
      ...(G && {
        sdk: G
      }),
      ...(!!Z && B && {
        dsn: ml.dsnToString(B)
      })
    };
    let I = "aggregates" in A ? [{
      type: "sessions"
    }, A] : [{
      type: "session"
    }, A.toJSON()];
    return ml.createEnvelope(Y, [I]);
  }
  function gzQ(A, B, Q, Z) {
    let G = ml.getSdkMetadataForEnvelopeHeader(Q);
    let Y = A.type && A.type !== "replay_event" ? A.type : "event";
    fzQ(A, Q && Q.sdk);
    let I = ml.createEventEnvelopeHeaders(A, G, Z, B);
    delete A.sdkProcessingMetadata;
    let W = [{
      type: Y
    }, A];
    return ml.createEnvelope(I, [W]);
  }
  em0.createEventEnvelope = gzQ;
  em0.createSessionEnvelope = hzQ;
}