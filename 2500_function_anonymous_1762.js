f5B => {
  Object.defineProperty(f5B, "__esModule", {
    value: true
  });
  f5B.ProxyLogger = undefined;
  var ug6 = u_1();
  class b5B {
    constructor(A, B, Q, Z) {
      this._provider = A;
      this.name = B;
      this.version = Q;
      this.options = Z;
    }
    emit(A) {
      this._getLogger().emit(A);
    }
    _getLogger() {
      if (this._delegate) {
        return this._delegate;
      }
      let A = this._provider.getDelegateLogger(this.name, this.version, this.options);
      if (!A) {
        return ug6.NOOP_LOGGER;
      }
      this._delegate = A;
      return this._delegate;
    }
  }
  f5B.ProxyLogger = b5B;
}