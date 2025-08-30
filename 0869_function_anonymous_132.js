oh0 => {
  Object.defineProperty(oh0, "__esModule", {
    value: true
  });
  var Xc1 = bX();
  var Fc1 = ZR();
  var $F1 = null;
  function e3Q(A) {
    Fc1.addHandler("error", A);
    Fc1.maybeInstrument("error", AZQ);
  }
  function AZQ() {
    $F1 = Xc1.GLOBAL_OBJ.onerror;
    Xc1.GLOBAL_OBJ.onerror = function (A, B, Q, Z, G) {
      let Y = {
        column: Z,
        error: G,
        line: Q,
        msg: A,
        url: B
      };
      Fc1.triggerHandlers("error", Y);
      if ($F1 && !$F1.__SENTRY_LOADER__) {
        return $F1.apply(this, arguments);
      }
      return false;
    };
    Xc1.GLOBAL_OBJ.onerror.__SENTRY_INSTRUMENTED__ = true;
  }
  oh0.addGlobalErrorInstrumentationHandler = e3Q;
}