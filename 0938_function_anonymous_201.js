Jd0 => {
  Object.defineProperty(Jd0, "__esModule", {
    value: true
  });
  var Wd0 = EA();
  var xDQ = BB1();
  function vDQ(A, B, Q, Z) {
    let G = {
      sent_at: new Date().toISOString()
    };
    if (Q && Q.sdk) {
      G.sdk = {
        name: Q.sdk.name,
        version: Q.sdk.version
      };
    }
    if (!!Z && B) {
      G.dsn = Wd0.dsnToString(B);
    }
    let Y = bDQ(A);
    return Wd0.createEnvelope(G, [Y]);
  }
  function bDQ(A) {
    let B = xDQ.serializeMetricBuckets(A);
    return [{
      type: "statsd",
      length: B.length
    }, B];
  }
  Jd0.createMetricEnvelope = vDQ;
}