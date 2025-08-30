class qG1 {
    startTime;
    _current;
    sampleTime;
    constructor(A, B = 0, Q = [0, 0]) {
      this.startTime = A;
      this._current = B;
      this.sampleTime = Q;
    }
    record(A) {
      this._current = A;
      this.sampleTime = wG1.millisToHrTime(Date.now());
    }
    setStartTime(A) {
      this.startTime = A;
    }
    toPointValue() {
      return this._current;
    }
  }