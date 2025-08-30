_parse(A) {
    if (typeof A.data !== "string") {
      let B = this._getOrReturnCtx(A);
      let Q = this._def.values;
      h2(B, {
        expected: J6.joinValues(Q),
        received: B.parsedType,
        code: aA.invalid_type
      });
      return tQ;
    }
    if (!this._cache) {
      this._cache = new Set(this._def.values);
    }
    if (!this._cache.has(A.data)) {
      let B = this._getOrReturnCtx(A);
      let Q = this._def.values;
      h2(B, {
        received: B.data,
        code: aA.invalid_enum_value,
        options: Q
      });
      return tQ;
    }
    return dX(A.data);
  }