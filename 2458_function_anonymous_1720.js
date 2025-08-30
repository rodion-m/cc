A4B => {
  Object.defineProperty(A4B, "__esModule", {
    value: true
  });
  A4B.createLogLevelDiagLogger = undefined;
  var dP = __1();
  function bf6(A, B) {
    if (A < dP.DiagLogLevel.NONE) {
      A = dP.DiagLogLevel.NONE;
    } else if (A > dP.DiagLogLevel.ALL) {
      A = dP.DiagLogLevel.ALL;
    }
    B = B || {};
    function Q(Z, G) {
      let Y = B[Z];
      if (typeof Y === "function" && A >= G) {
        return Y.bind(B);
      }
      return function () {};
    }
    return {
      error: Q("error", dP.DiagLogLevel.ERROR),
      warn: Q("warn", dP.DiagLogLevel.WARN),
      info: Q("info", dP.DiagLogLevel.INFO),
      debug: Q("debug", dP.DiagLogLevel.DEBUG),
      verbose: Q("verbose", dP.DiagLogLevel.VERBOSE)
    };
  }
  A4B.createLogLevelDiagLogger = bf6;
}