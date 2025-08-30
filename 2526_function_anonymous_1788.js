W7B => {
  Object.defineProperty(W7B, "__esModule", {
    value: true
  });
  W7B.AnchoredClock = undefined;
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
  W7B.AnchoredClock = I7B;
}