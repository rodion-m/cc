class B11 {
    _writableMetricStorage;
    _descriptor;
    constructor(A, B) {
      this._writableMetricStorage = A;
      this._descriptor = B;
    }
    _record(A, B = {}, Q = A11.context.active()) {
      if (typeof A !== "number") {
        A11.diag.warn(`non-number value provided to metric ${this._descriptor.name}: ${A}`);
        return;
      }
      if (this._descriptor.valueType === A11.ValueType.INT && !Number.isInteger(A)) {
        A11.diag.warn(`INT value type cannot accept a floating-point value for ${this._descriptor.name}, ignoring the fractional digits.`);
        A = Math.trunc(A);
        if (!Number.isInteger(A)) {
          return;
        }
      }
      this._writableMetricStorage.record(A, B, Q, f05.millisToHrTime(Date.now()));
    }
  }