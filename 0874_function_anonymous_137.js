Fg0 => {
  Object.defineProperty(Fg0, "__esModule", {
    value: true
  });
  var wZQ = mq();
  var qZQ = Y$();
  var Gg0 = td1();
  var Yg0 = Zc1();
  var Ig0 = Jc1();
  var Wg0 = Vc1();
  var Jg0 = zc1();
  var Xg0 = Cc1();
  var Ec1 = Uc1();
  function NZQ(A, B) {
    switch (A) {
      case "console":
        return Gg0.addConsoleInstrumentationHandler(B);
      case "dom":
        return Yg0.addClickKeypressInstrumentationHandler(B);
      case "xhr":
        return Ec1.addXhrInstrumentationHandler(B);
      case "fetch":
        return Ig0.addFetchInstrumentationHandler(B);
      case "history":
        return Xg0.addHistoryInstrumentationHandler(B);
      case "error":
        return Wg0.addGlobalErrorInstrumentationHandler(B);
      case "unhandledrejection":
        return Jg0.addGlobalUnhandledRejectionInstrumentationHandler(B);
      default:
        if (wZQ.DEBUG_BUILD) {
          qZQ.logger.warn("unknown instrumentation type:", A);
        }
    }
  }
  Fg0.addConsoleInstrumentationHandler = Gg0.addConsoleInstrumentationHandler;
  Fg0.addClickKeypressInstrumentationHandler = Yg0.addClickKeypressInstrumentationHandler;
  Fg0.addFetchInstrumentationHandler = Ig0.addFetchInstrumentationHandler;
  Fg0.addGlobalErrorInstrumentationHandler = Wg0.addGlobalErrorInstrumentationHandler;
  Fg0.addGlobalUnhandledRejectionInstrumentationHandler = Jg0.addGlobalUnhandledRejectionInstrumentationHandler;
  Fg0.addHistoryInstrumentationHandler = Xg0.addHistoryInstrumentationHandler;
  Fg0.SENTRY_XHR_DATA_KEY = Ec1.SENTRY_XHR_DATA_KEY;
  Fg0.addXhrInstrumentationHandler = Ec1.addXhrInstrumentationHandler;
  Fg0.addInstrumentationHandler = NZQ;
}