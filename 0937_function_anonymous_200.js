Id0 => {
  Object.defineProperty(Id0, "__esModule", {
    value: true
  });
  var UDQ = EA();
  function EDQ(A, B, Q, Z) {
    let G = Object.entries(UDQ.dropUndefinedKeys(Z)).sort((Y, I) => Y[0].localeCompare(I[0]));
    return `${A}${B}${Q}${G}`;
  }
  function $DQ(A) {
    let B = 0;
    for (let Q = 0; Q < A.length; Q++) {
      let Z = A.charCodeAt(Q);
      B = (B << 5) - B + Z;
      B &= B;
    }
    return B >>> 0;
  }
  function wDQ(A) {
    let B = "";
    for (let Q of A) {
      let Z = Object.entries(Q.tags);
      let G = Z.length > 0 ? `|#${Z.map(([Y, I]) => `${Y}:${I}`).join(",")}` : "";
      B += `${Q.name}@${Q.unit}:${Q.metric}|${Q.metricType}${G}|T${Q.timestamp}
`;
    }
    return B;
  }
  function qDQ(A) {
    return A.replace(/[^\w]+/gi, "_");
  }
  function NDQ(A) {
    return A.replace(/[^\w\-.]+/gi, "_");
  }
  function LDQ(A) {
    return A.replace(/[^\w\-./]+/gi, "");
  }
  var MDQ = [[`
`, "\\n"], ["\r", "\\r"], ["\t", "\\t"], ["\\", "\\\\"], ["|", "\\u{7c}"], [",", "\\u{2c}"]];
  function ODQ(A) {
    for (let [B, Q] of MDQ) {
      if (A === B) {
        return Q;
      }
    }
    return A;
  }
  function RDQ(A) {
    return [...A].reduce((B, Q) => B + ODQ(Q), "");
  }
  function TDQ(A) {
    let B = {};
    for (let Q in A) {
      if (Object.prototype.hasOwnProperty.call(A, Q)) {
        let Z = LDQ(Q);
        B[Z] = RDQ(String(A[Q]));
      }
    }
    return B;
  }
  Id0.getBucketKey = EDQ;
  Id0.sanitizeMetricKey = NDQ;
  Id0.sanitizeTags = TDQ;
  Id0.sanitizeUnit = qDQ;
  Id0.serializeMetricBuckets = wDQ;
  Id0.simpleHash = $DQ;
}