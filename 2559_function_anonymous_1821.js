bFB => {
  Object.defineProperty(bFB, "__esModule", {
    value: true
  });
  bFB.diagLogLevelFromString = undefined;
  var pP = F9();
  var vFB = {
    ALL: pP.DiagLogLevel.ALL,
    VERBOSE: pP.DiagLogLevel.VERBOSE,
    DEBUG: pP.DiagLogLevel.DEBUG,
    INFO: pP.DiagLogLevel.INFO,
    WARN: pP.DiagLogLevel.WARN,
    ERROR: pP.DiagLogLevel.ERROR,
    NONE: pP.DiagLogLevel.NONE
  };
  function ge6(A) {
    if (A == null) {
      return;
    }
    let B = vFB[A.toUpperCase()];
    if (B == null) {
      pP.diag.warn(`Unknown log level "${A}", expected one of ${Object.keys(vFB)}, using default`);
      return pP.DiagLogLevel.INFO;
    }
    return B;
  }
  bFB.diagLogLevelFromString = ge6;
}