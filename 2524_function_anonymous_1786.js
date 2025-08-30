A7B => {
  Object.defineProperty(A7B, "__esModule", {
    value: true
  });
  A7B.parseKeyPairsIntoRecord = A7B.parsePairKeyValue = A7B.getKeyPairs = A7B.serializeKeyPairs = undefined;
  var zm6 = F9();
  var qm = QE0();
  function Dm6(A) {
    return A.reduce((B, Q) => {
      let Z = `${B}${B !== "" ? qm.BAGGAGE_ITEMS_SEPARATOR : ""}${Q}`;
      if (Z.length > qm.BAGGAGE_MAX_TOTAL_LENGTH) {
        return B;
      } else {
        return Z;
      }
    }, "");
  }
  A7B.serializeKeyPairs = Dm6;
  function Cm6(A) {
    return A.getAllEntries().map(([B, Q]) => {
      let Z = `${encodeURIComponent(B)}=${encodeURIComponent(Q.value)}`;
      if (Q.metadata !== undefined) {
        Z += qm.BAGGAGE_PROPERTIES_SEPARATOR + Q.metadata.toString();
      }
      return Z;
    });
  }
  A7B.getKeyPairs = Cm6;
  function e8B(A) {
    let B = A.split(qm.BAGGAGE_PROPERTIES_SEPARATOR);
    if (B.length <= 0) {
      return;
    }
    let Q = B.shift();
    if (!Q) {
      return;
    }
    let Z = Q.indexOf(qm.BAGGAGE_KEY_PAIR_SEPARATOR);
    if (Z <= 0) {
      return;
    }
    let G = decodeURIComponent(Q.substring(0, Z).trim());
    let Y = decodeURIComponent(Q.substring(Z + 1).trim());
    let I;
    if (B.length > 0) {
      I = zm6.baggageEntryMetadataFromString(B.join(qm.BAGGAGE_PROPERTIES_SEPARATOR));
    }
    return {
      key: G,
      value: Y,
      metadata: I
    };
  }
  A7B.parsePairKeyValue = e8B;
  function Um6(A) {
    if (typeof A !== "string" || A.length === 0) {
      return {};
    }
    return A.split(qm.BAGGAGE_ITEMS_SEPARATOR).map(B => {
      return e8B(B);
    }).filter(B => B !== undefined && B.value.length > 0).reduce((B, Q) => {
      B[Q.key] = Q.value;
      return B;
    }, {});
  }
  A7B.parseKeyPairsIntoRecord = Um6;
}