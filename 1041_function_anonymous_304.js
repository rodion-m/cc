Zs0 => {
  Object.defineProperty(Zs0, "__esModule", {
    value: true
  });
  var As0 = j9();
  var pj = EA();
  var WyQ = NB1();
  var Bs0 = "ExtraErrorData";
  var JyQ = (A = {}) => {
    let B = A.depth || 3;
    let Q = A.captureErrorCause || false;
    return {
      name: Bs0,
      setupOnce() {},
      processEvent(Z, G) {
        return FyQ(Z, G, B, Q);
      }
    };
  };
  var Qs0 = As0.defineIntegration(JyQ);
  var XyQ = As0.convertIntegrationFnToClass(Bs0, Qs0);
  function FyQ(A, B = {}, Q, Z) {
    if (!B.originalException || !pj.isError(B.originalException)) {
      return A;
    }
    let G = B.originalException.name || B.originalException.constructor.name;
    let Y = VyQ(B.originalException, Z);
    if (Y) {
      let I = {
        ...A.contexts
      };
      let W = pj.normalize(Y, Q);
      if (pj.isPlainObject(W)) {
        pj.addNonEnumerableProperty(W, "__sentry_skip_normalization__", true);
        I[G] = W;
      }
      return {
        ...A,
        contexts: I
      };
    }
    return A;
  }
  function VyQ(A, B) {
    try {
      let Q = ["name", "message", "stack", "line", "column", "fileName", "lineNumber", "columnNumber", "toJSON"];
      let Z = {};
      for (let G of Object.keys(A)) {
        if (Q.indexOf(G) !== -1) {
          continue;
        }
        let Y = A[G];
        Z[G] = pj.isError(Y) ? Y.toString() : Y;
      }
      if (B && A.cause !== undefined) {
        Z.cause = pj.isError(A.cause) ? A.cause.toString() : A.cause;
      }
      if (typeof A.toJSON === "function") {
        let G = A.toJSON();
        for (let Y of Object.keys(G)) {
          let I = G[Y];
          Z[Y] = pj.isError(I) ? I.toString() : I;
        }
      }
      return Z;
    } catch (Q) {
      if (WyQ.DEBUG_BUILD) {
        pj.logger.error("Unable to extract extra data from the Error object:", Q);
      }
    }
    return null;
  }
  Zs0.ExtraErrorData = XyQ;
  Zs0.extraErrorDataIntegration = Qs0;
}