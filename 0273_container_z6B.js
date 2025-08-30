class z6B {
    getTracer(A, B, Q) {
      return this.getDelegateTracer(A, B, Q) ?? new uh6.ProxyTracer(this, A, B, Q);
    }
    getDelegate() {
      return this._delegate ?? dh6;
    }
    setDelegate(A) {
      this._delegate = A;
    }
    getDelegateTracer(A, B, Q) {
      var Z;
      if ((Z = this._delegate) === null || Z === undefined) {
        return undefined;
      } else {
        return Z.getTracer(A, B, Q);
      }
    }
  }