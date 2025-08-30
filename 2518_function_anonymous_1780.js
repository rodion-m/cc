S8B => {
  Object.defineProperty(S8B, "__esModule", {
    value: true
  });
  S8B.ExponentMapping = undefined;
  var ae = eU0();
  var lu6 = l_1();
  var T8B = p_1();
  class P8B {
    _shift;
    constructor(A) {
      this._shift = -A;
    }
    mapToIndex(A) {
      if (A < ae.MIN_VALUE) {
        return this._minNormalLowerBoundaryIndex();
      }
      let B = ae.getNormalBase2(A);
      let Q = this._rightShift(ae.getSignificand(A) - 1, ae.SIGNIFICAND_WIDTH);
      return B + Q >> this._shift;
    }
    lowerBoundary(A) {
      let B = this._minNormalLowerBoundaryIndex();
      if (A < B) {
        throw new T8B.MappingError(`underflow: ${A} is < minimum lower boundary: ${B}`);
      }
      let Q = this._maxNormalLowerBoundaryIndex();
      if (A > Q) {
        throw new T8B.MappingError(`overflow: ${A} is > maximum lower boundary: ${Q}`);
      }
      return lu6.ldexp(1, A << this._shift);
    }
    get scale() {
      if (this._shift === 0) {
        return 0;
      }
      return -this._shift;
    }
    _minNormalLowerBoundaryIndex() {
      let A = ae.MIN_NORMAL_EXPONENT >> this._shift;
      if (this._shift < 2) {
        A--;
      }
      return A;
    }
    _maxNormalLowerBoundaryIndex() {
      return ae.MAX_NORMAL_EXPONENT >> this._shift;
    }
    _rightShift(A, B) {
      return Math.floor(A * Math.pow(2, -B));
    }
  }
  S8B.ExponentMapping = P8B;
}