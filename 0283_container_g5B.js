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