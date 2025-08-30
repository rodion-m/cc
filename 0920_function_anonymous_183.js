Mm0 => {
  Object.defineProperty(Mm0, "__esModule", {
    value: true
  });
  var Zl1 = EA();
  var WHQ = pY();
  var JHQ = pF1();
  var Lm0 = false;
  function XHQ() {
    if (Lm0) {
      return;
    }
    Lm0 = true;
    Zl1.addGlobalErrorInstrumentationHandler(Gl1);
    Zl1.addGlobalUnhandledRejectionInstrumentationHandler(Gl1);
  }
  function Gl1() {
    let A = JHQ.getActiveTransaction();
    if (A) {
      if (WHQ.DEBUG_BUILD) {
        Zl1.logger.log("[Tracing] Transaction: internal_error -> Global error occured");
      }
      A.setStatus("internal_error");
    }
  }
  Gl1.tag = "sentry_tracingErrorCallback";
  Mm0.registerErrorInstrumentation = XHQ;
}