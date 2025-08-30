class Si extends h4 {
  _parse(A) {
    let B = J6.getValidEnumValues(this._def.values);
    let Q = this._getOrReturnCtx(A);
    if (Q.parsedType !== U2.string && Q.parsedType !== U2.number) {
      let Z = J6.objectValues(B);
      h2(Q, {
        expected: J6.joinValues(Z),
        received: Q.parsedType,
        code: aA.invalid_type
      });
      return tQ;
    }
    if (!this._cache) {
      this._cache = new Set(J6.getValidEnumValues(this._def.values));
    }
    if (!this._cache.has(A.data)) {
      let Z = J6.objectValues(B);
      h2(Q, {
        received: Q.data,
        code: aA.invalid_enum_value,
        options: Z
      });
      return tQ;
    }
    return dX(A.data);
  }
  get enum() {
    return this._def.values;
  }
}