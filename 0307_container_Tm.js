class Tm {
    startTime;
    monotonic;
    _current;
    reset;
    constructor(A, B, Q = 0, Z = false) {
      this.startTime = A;
      this.monotonic = B;
      this._current = Q;
      this.reset = Z;
    }
    record(A) {
      if (this.monotonic && A < 0) {
        return;
      }
      this._current += A;
    }
    setStartTime(A) {
      this.startTime = A;
    }
    toPointValue() {
      return this._current;
    }
  }