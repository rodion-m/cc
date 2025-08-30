o5B => {
  Object.defineProperty(o5B, "__esModule", {
    value: true
  });
  o5B.LogsAPI = undefined;
  var oU = s5B();
  var tg6 = m_1();
  var r5B = dU0();
  class pU0 {
    constructor() {
      this._proxyLoggerProvider = new r5B.ProxyLoggerProvider();
    }
    static getInstance() {
      if (!this._instance) {
        this._instance = new pU0();
      }
      return this._instance;
    }
    setGlobalLoggerProvider(A) {
      if (oU._global[oU.GLOBAL_LOGS_API_KEY]) {
        return this.getLoggerProvider();
      }
      oU._global[oU.GLOBAL_LOGS_API_KEY] = oU.makeGetter(oU.API_BACKWARDS_COMPATIBILITY_VERSION, A, tg6.NOOP_LOGGER_PROVIDER);
      this._proxyLoggerProvider.setDelegate(A);
      return A;
    }
    getLoggerProvider() {
      var A;
      return ((A = oU._global[oU.GLOBAL_LOGS_API_KEY]) === null || A === undefined ? undefined : A.call(oU._global, oU.API_BACKWARDS_COMPATIBILITY_VERSION)) ?? this._proxyLoggerProvider;
    }
    getLogger(A, B, Q) {
      return this.getLoggerProvider().getLogger(A, B, Q);
    }
    disable() {
      delete oU._global[oU.GLOBAL_LOGS_API_KEY];
      this._proxyLoggerProvider = new r5B.ProxyLoggerProvider();
    }
  }
  o5B.LogsAPI = pU0;
}