Ud0 => {
  Object.defineProperty(Ud0, "__esModule", {
    value: true
  });
  var wl1 = EA();
  function sDQ(A, B, Q, Z, G) {
    let Y = {
      sent_at: new Date().toISOString()
    };
    if (Q && Q.sdk) {
      Y.sdk = {
        name: Q.sdk.name,
        version: Q.sdk.version
      };
    }
    if (!!Z && !!G) {
      Y.dsn = wl1.dsnToString(G);
    }
    if (B) {
      Y.trace = wl1.dropUndefinedKeys(B);
    }
    let I = rDQ(A);
    return wl1.createEnvelope(Y, [I]);
  }
  function rDQ(A) {
    return [{
      type: "check_in"
    }, A];
  }
  Ud0.createCheckInEnvelope = sDQ;
}