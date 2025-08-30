i6B => {
  Object.defineProperty(i6B, "__esModule", {
    value: true
  });
  i6B.MetricsAPI = undefined;
  var Wg6 = l6B();
  var RU0 = $m();
  var p6B = wm();
  var TU0 = "metrics";
  class PU0 {
    constructor() {}
    static getInstance() {
      if (!this._instance) {
        this._instance = new PU0();
      }
      return this._instance;
    }
    setGlobalMeterProvider(A) {
      return RU0.registerGlobal(TU0, A, p6B.DiagAPI.instance());
    }
    getMeterProvider() {
      return RU0.getGlobal(TU0) || Wg6.NOOP_METER_PROVIDER;
    }
    getMeter(A, B, Q) {
      return this.getMeterProvider().getMeter(A, B, Q);
    }
    disable() {
      RU0.unregisterGlobal(TU0, p6B.DiagAPI.instance());
    }
  }
  i6B.MetricsAPI = PU0;
}