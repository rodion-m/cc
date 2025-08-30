D6B => {
  Object.defineProperty(D6B, "__esModule", {
    value: true
  });
  D6B.ProxyTracerProvider = undefined;
  var uh6 = EU0();
  var mh6 = H6B();
  var dh6 = new mh6.NoopTracerProvider();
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
  D6B.ProxyTracerProvider = z6B;
}