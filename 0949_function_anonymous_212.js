cd0 => {
  Object.defineProperty(cd0, "__esModule", {
    value: true
  });
  var dd0 = EA();
  function eCQ(A, B) {
    let Q = {
      sent_at: new Date().toISOString()
    };
    if (B) {
      Q.dsn = dd0.dsnToString(B);
    }
    let Z = A.map(AUQ);
    return dd0.createEnvelope(Q, Z);
  }
  function AUQ(A) {
    return [{
      type: "span"
    }, A];
  }
  cd0.createSpanEnvelope = eCQ;
}