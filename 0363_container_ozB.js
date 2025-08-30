class ozB {
    _delegate;
    constructor(A) {
      this._delegate = A;
    }
    export(A, B) {
      this._delegate.export(A, B);
    }
    forceFlush() {
      return this._delegate.forceFlush();
    }
    shutdown() {
      return this._delegate.shutdown();
    }
  }