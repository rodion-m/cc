class zG1 {
    startTime;
    _boundaries;
    _recordMinMax;
    _current;
    constructor(A, B, Q = true, Z = ju6(B)) {
      this.startTime = A;
      this._boundaries = B;
      this._recordMinMax = Q;
      this._current = Z;
    }
    record(A) {
      if (Number.isNaN(A)) {
        return;
      }
      this._current.count += 1;
      this._current.sum += A;
      if (this._recordMinMax) {
        this._current.min = Math.min(A, this._current.min);
        this._current.max = Math.max(A, this._current.max);
        this._current.hasMinMax = true;
      }
      let B = Su6.binarySearchUB(this._boundaries, A);
      this._current.buckets.counts[B] += 1;
    }
    setStartTime(A) {
      this.startTime = A;
    }
    toPointValue() {
      return this._current;
    }
  }