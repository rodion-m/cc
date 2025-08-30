class Q11 {
    _observableRegistry;
    _metricStorages;
    _descriptor;
    constructor(A, B, Q) {
      this._observableRegistry = Q;
      this._descriptor = A;
      this._metricStorages = B;
    }
    addCallback(A) {
      this._observableRegistry.addCallback(A, this);
    }
    removeCallback(A) {
      this._observableRegistry.removeCallback(A, this);
    }
  }