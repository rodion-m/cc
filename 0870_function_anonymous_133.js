th0 => {
  Object.defineProperty(th0, "__esModule", {
    value: true
  });
  var Kc1 = bX();
  var Hc1 = ZR();
  var wF1 = null;
  function QZQ(A) {
    Hc1.addHandler("unhandledrejection", A);
    Hc1.maybeInstrument("unhandledrejection", ZZQ);
  }
  function ZZQ() {
    wF1 = Kc1.GLOBAL_OBJ.onunhandledrejection;
    Kc1.GLOBAL_OBJ.onunhandledrejection = function (A) {
      let B = A;
      Hc1.triggerHandlers("unhandledrejection", B);
      if (wF1 && !wF1.__SENTRY_LOADER__) {
        return wF1.apply(this, arguments);
      }
      return true;
    };
    Kc1.GLOBAL_OBJ.onunhandledrejection.__SENTRY_INSTRUMENTED__ = true;
  }
  th0.addGlobalUnhandledRejectionInstrumentationHandler = QZQ;
}