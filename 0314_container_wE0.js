class wE0 {
    _maxSize;
    _recordMinMax;
    constructor(A = 160, B = true) {
      this._maxSize = A;
      this._recordMinMax = B;
    }
    createAggregator(A) {
      return new Pm.ExponentialHistogramAggregator(this._maxSize, this._recordMinMax);
    }
  }