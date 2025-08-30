class I7B {
    _monotonicClock;
    _epochMillis;
    _performanceMillis;
    constructor(A, B) {
      this._monotonicClock = B;
      this._epochMillis = A.now();
      this._performanceMillis = B.now();
    }
    now() {
      let A = this._monotonicClock.now() - this._performanceMillis;
      return this._epochMillis + A;
    }
  }