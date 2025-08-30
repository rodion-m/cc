g4B => {
  Object.defineProperty(g4B, "__esModule", {
    value: true
  });
  g4B.ContextAPI = undefined;
  var Xh6 = f4B();
  var WU0 = $m();
  var h4B = wm();
  var JU0 = "context";
  var Fh6 = new Xh6.NoopContextManager();
  class XU0 {
    constructor() {}
    static getInstance() {
      if (!this._instance) {
        this._instance = new XU0();
      }
      return this._instance;
    }
    setGlobalContextManager(A) {
      return WU0.registerGlobal(JU0, A, h4B.DiagAPI.instance());
    }
    active() {
      return this._getContextManager().active();
    }
    with(A, B, Q, ...Z) {
      return this._getContextManager().with(A, B, Q, ...Z);
    }
    bind(A, B) {
      return this._getContextManager().bind(A, B);
    }
    _getContextManager() {
      return WU0.getGlobal(JU0) || Fh6;
    }
    disable() {
      this._getContextManager().disable();
      WU0.unregisterGlobal(JU0, h4B.DiagAPI.instance());
    }
  }
  g4B.ContextAPI = XU0;
}