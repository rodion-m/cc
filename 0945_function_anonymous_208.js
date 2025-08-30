jd0 => {
  Object.defineProperty(jd0, "__esModule", {
    value: true
  });
  var Pd0 = EA();
  var yCQ = pY();
  var kCQ = eD();
  var _CQ = lq();
  function xCQ(A, B) {
    if (B.debug === true) {
      if (yCQ.DEBUG_BUILD) {
        Pd0.logger.enable();
      } else {
        Pd0.consoleSandbox(() => {
          console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.");
        });
      }
    }
    kCQ.getCurrentScope().update(B.initialScope);
    let Z = new A(B);
    Sd0(Z);
    vCQ(Z);
  }
  function Sd0(A) {
    let Q = _CQ.getCurrentHub().getStackTop();
    Q.client = A;
    Q.scope.setClient(A);
  }
  function vCQ(A) {
    if (A.init) {
      A.init();
    } else if (A.setupIntegrations) {
      A.setupIntegrations();
    }
  }
  jd0.initAndBind = xCQ;
  jd0.setCurrentClient = Sd0;
}