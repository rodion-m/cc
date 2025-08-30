J5B => {
  Object.defineProperty(J5B, "__esModule", {
    value: true
  });
  J5B.PropagationAPI = undefined;
  var jU0 = $m();
  var Ug6 = B5B();
  var I5B = IU0();
  var g_1 = Y5B();
  var Eg6 = aC0();
  var W5B = wm();
  var yU0 = "propagation";
  var $g6 = new Ug6.NoopTextMapPropagator();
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
  J5B.PropagationAPI = kU0;
}