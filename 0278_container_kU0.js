class kU0 {
    constructor() {
      this.createBaggage = Eg6.createBaggage;
      this.getBaggage = g_1.getBaggage;
      this.getActiveBaggage = g_1.getActiveBaggage;
      this.setBaggage = g_1.setBaggage;
      this.deleteBaggage = g_1.deleteBaggage;
    }
    static getInstance() {
      if (!this._instance) {
        this._instance = new kU0();
      }
      return this._instance;
    }
    setGlobalPropagator(A) {
      return jU0.registerGlobal(yU0, A, W5B.DiagAPI.instance());
    }
    inject(A, B, Q = I5B.defaultTextMapSetter) {
      return this._getGlobalPropagator().inject(A, B, Q);
    }
    extract(A, B, Q = I5B.defaultTextMapGetter) {
      return this._getGlobalPropagator().extract(A, B, Q);
    }
    fields() {
      return this._getGlobalPropagator().fields();
    }
    disable() {
      jU0.unregisterGlobal(yU0, W5B.DiagAPI.instance());
    }
    _getGlobalPropagator() {
      return jU0.getGlobal(yU0) || $g6;
    }
  }