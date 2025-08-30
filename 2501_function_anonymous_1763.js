u5B => {
  Object.defineProperty(u5B, "__esModule", {
    value: true
  });
  u5B.ProxyLoggerProvider = undefined;
  var mg6 = m_1();
  var dg6 = mU0();
  class g5B {
    getLogger(A, B, Q) {
      return this.getDelegateLogger(A, B, Q) ?? new dg6.ProxyLogger(this, A, B, Q);
    }
    getDelegate() {
      return this._delegate ?? mg6.NOOP_LOGGER_PROVIDER;
    }
    setDelegate(A) {
      this._delegate = A;
    }
    getDelegateLogger(A, B, Q) {
      var Z;
      if ((Z = this._delegate) === null || Z === undefined) {
        return undefined;
      } else {
        return Z.getLogger(A, B, Q);
      }
    }
  }
  u5B.ProxyLoggerProvider = g5B;
}