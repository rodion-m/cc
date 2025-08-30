ta0 => {
  Object.defineProperty(ta0, "__esModule", {
    value: true
  });
  var ia0 = j9();
  var tjQ = EA();
  var ejQ = NB1();
  var na0 = "Dedupe";
  var AyQ = () => {
    let A;
    return {
      name: na0,
      setupOnce() {},
      processEvent(B) {
        if (B.type) {
          return B;
        }
        try {
          if (sa0(B, A)) {
            if (ejQ.DEBUG_BUILD) {
              tjQ.logger.warn("Event dropped due to being a duplicate of previously captured event.");
            }
            return null;
          }
        } catch (Q) {}
        return A = B;
      }
    };
  };
  var aa0 = ia0.defineIntegration(AyQ);
  var ByQ = ia0.convertIntegrationFnToClass(na0, aa0);
  function sa0(A, B) {
    if (!B) {
      return false;
    }
    if (QyQ(A, B)) {
      return true;
    }
    if (ZyQ(A, B)) {
      return true;
    }
    return false;
  }
  function QyQ(A, B) {
    let Q = A.message;
    let Z = B.message;
    if (!Q && !Z) {
      return false;
    }
    if (Q && !Z || !Q && Z) {
      return false;
    }
    if (Q !== Z) {
      return false;
    }
    if (!oa0(A, B)) {
      return false;
    }
    if (!ra0(A, B)) {
      return false;
    }
    return true;
  }
  function ZyQ(A, B) {
    let Q = la0(B);
    let Z = la0(A);
    if (!Q || !Z) {
      return false;
    }
    if (Q.type !== Z.type || Q.value !== Z.value) {
      return false;
    }
    if (!oa0(A, B)) {
      return false;
    }
    if (!ra0(A, B)) {
      return false;
    }
    return true;
  }
  function ra0(A, B) {
    let Q = pa0(A);
    let Z = pa0(B);
    if (!Q && !Z) {
      return true;
    }
    if (Q && !Z || !Q && Z) {
      return false;
    }
    Q = Q;
    Z = Z;
    if (Z.length !== Q.length) {
      return false;
    }
    for (let G = 0; G < Z.length; G++) {
      let Y = Z[G];
      let I = Q[G];
      if (Y.filename !== I.filename || Y.lineno !== I.lineno || Y.colno !== I.colno || Y.function !== I.function) {
        return false;
      }
    }
    return true;
  }
  function oa0(A, B) {
    let Q = A.fingerprint;
    let Z = B.fingerprint;
    if (!Q && !Z) {
      return true;
    }
    if (Q && !Z || !Q && Z) {
      return false;
    }
    Q = Q;
    Z = Z;
    try {
      return Q.join("") === Z.join("");
    } catch (G) {
      return false;
    }
  }
  function la0(A) {
    return A.exception && A.exception.values && A.exception.values[0];
  }
  function pa0(A) {
    let B = A.exception;
    if (B) {
      try {
        return B.values[0].stacktrace.frames;
      } catch (Q) {
        return;
      }
    }
    return;
  }
  ta0.Dedupe = ByQ;
  ta0._shouldDropEvent = sa0;
  ta0.dedupeIntegration = aa0;
}