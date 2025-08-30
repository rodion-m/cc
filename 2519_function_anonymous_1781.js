v8B => {
  Object.defineProperty(v8B, "__esModule", {
    value: true
  });
  v8B.LogarithmMapping = undefined;
  var se = eU0();
  var k8B = l_1();
  var _8B = p_1();
  class x8B {
    _scale;
    _scaleFactor;
    _inverseFactor;
    constructor(A) {
      this._scale = A;
      this._scaleFactor = k8B.ldexp(Math.LOG2E, A);
      this._inverseFactor = k8B.ldexp(Math.LN2, -A);
    }
    mapToIndex(A) {
      if (A <= se.MIN_VALUE) {
        return this._minNormalLowerBoundaryIndex() - 1;
      }
      if (se.getSignificand(A) === 0) {
        return (se.getNormalBase2(A) << this._scale) - 1;
      }
      let B = Math.floor(Math.log(A) * this._scaleFactor);
      let Q = this._maxNormalLowerBoundaryIndex();
      if (B >= Q) {
        return Q;
      }
      return B;
    }
    lowerBoundary(A) {
      let B = this._maxNormalLowerBoundaryIndex();
      if (A >= B) {
        if (A === B) {
          return Math.exp((A - (1 << this._scale)) / this._scaleFactor) * 2;
        }
        throw new _8B.MappingError(`overflow: ${A} is > maximum lower boundary: ${B}`);
      }
      let Q = this._minNormalLowerBoundaryIndex();
      if (A <= Q) {
        if (A === Q) {
          return se.MIN_VALUE;
        } else if (A === Q - 1) {
          return Math.exp((A + (1 << this._scale)) / this._scaleFactor) / 2;
        }
        throw new _8B.MappingError(`overflow: ${A} is < minimum lower boundary: ${Q}`);
      }
      return Math.exp(A * this._inverseFactor);
    }
    get scale() {
      return this._scale;
    }
    _minNormalLowerBoundaryIndex() {
      return se.MIN_NORMAL_EXPONENT << this._scale;
    }
    _maxNormalLowerBoundaryIndex() {
      return (se.MAX_NORMAL_EXPONENT + 1 << this._scale) - 1;
    }
  }
  v8B.LogarithmMapping = x8B;
}