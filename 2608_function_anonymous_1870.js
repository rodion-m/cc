sHB => {
  Object.defineProperty(sHB, "__esModule", {
    value: true
  });
  sHB.BatchObservableResultImpl = sHB.ObservableResultImpl = undefined;
  var Z11 = F9();
  var iHB = PG1();
  var HA5 = Hx1();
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
  sHB.ObservableResultImpl = nHB;
  class aHB {
    _buffer = new Map();
    observe(A, B, Q = {}) {
      if (!HA5.isObservableInstrument(A)) {
        return;
      }
      let Z = this._buffer.get(A);
      if (Z == null) {
        Z = new iHB.AttributeHashMap();
        this._buffer.set(A, Z);
      }
      if (typeof B !== "number") {
        Z11.diag.warn(`non-number value provided to metric ${A._descriptor.name}: ${B}`);
        return;
      }
      if (A._descriptor.valueType === Z11.ValueType.INT && !Number.isInteger(B)) {
        Z11.diag.warn(`INT value type cannot accept a floating-point value for ${A._descriptor.name}, ignoring the fractional digits.`);
        B = Math.trunc(B);
        if (!Number.isInteger(B)) {
          return;
        }
      }
      Z.set(Q, B);
    }
  }
  sHB.BatchObservableResultImpl = aHB;
}