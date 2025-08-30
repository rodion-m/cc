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