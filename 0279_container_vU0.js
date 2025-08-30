class vU0 {
    constructor() {
      this._proxyTracerProvider = new z5B.ProxyTracerProvider();
      this.wrapSpanContext = D5B.wrapSpanContext;
      this.isSpanContextValid = D5B.isSpanContextValid;
      this.deleteSpan = ie.deleteSpan;
      this.getSpan = ie.getSpan;
      this.getActiveSpan = ie.getActiveSpan;
      this.getSpanContext = ie.getSpanContext;
      this.setSpan = ie.setSpan;
      this.setSpanContext = ie.setSpanContext;
    }
    static getInstance() {
      if (!this._instance) {
        this._instance = new vU0();
      }
      return this._instance;
    }
    setGlobalTracerProvider(A) {
      let B = _U0.registerGlobal(xU0, this._proxyTracerProvider, C5B.DiagAPI.instance());
      if (B) {
        this._proxyTracerProvider.setDelegate(A);
      }
      return B;
    }
    getTracerProvider() {
      return _U0.getGlobal(xU0) || this._proxyTracerProvider;
    }
    getTracer(A, B) {
      return this.getTracerProvider().getTracer(A, B);
    }
    disable() {
      _U0.unregisterGlobal(xU0, C5B.DiagAPI.instance());
      this._proxyTracerProvider = new z5B.ProxyTracerProvider();
    }
  }