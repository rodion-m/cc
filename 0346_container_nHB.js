class nHB {
    _instrumentName;
    _valueType;
    _buffer = new iHB.AttributeHashMap();
    constructor(A, B) {
      this._instrumentName = A;
      this._valueType = B;
    }
    observe(A, B = {}) {
      if (typeof A !== "number") {
        Z11.diag.warn(`non-number value provided to metric ${this._instrumentName}: ${A}`);
        return;
      }
      if (this._valueType === Z11.ValueType.INT && !Number.isInteger(A)) {
        Z11.diag.warn(`INT value type cannot accept a floating-point value for ${this._instrumentName}, ignoring the fractional digits.`);
        A = Math.trunc(A);
        if (!Number.isInteger(A)) {
          return;
        }
      }
      this._buffer.set(B, A);
    }
  }