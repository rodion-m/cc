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