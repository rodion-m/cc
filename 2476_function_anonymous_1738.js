J6B => {
  Object.defineProperty(J6B, "__esModule", {
    value: true
  });
  J6B.ProxyTracer = undefined;
  var fh6 = UU0();
  var hh6 = new fh6.NoopTracer();
  class W6B {
    constructor(A, B, Q, Z) {
      this._provider = A;
      this.name = B;
      this.version = Q;
      this.options = Z;
    }
    startSpan(A, B, Q) {
      return this._getTracer().startSpan(A, B, Q);
    }
    startActiveSpan(A, B, Q, Z) {
      let G = this._getTracer();
      return Reflect.apply(G.startActiveSpan, G, arguments);
    }
    _getTracer() {
      if (this._delegate) {
        return this._delegate;
      }
      let A = this._provider.getDelegateTracer(this.name, this.version, this.options);
      if (!A) {
        return hh6;
      }
      this._delegate = A;
      return this._delegate;
    }
  }
  J6B.ProxyTracer = W6B;
}