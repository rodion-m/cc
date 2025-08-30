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