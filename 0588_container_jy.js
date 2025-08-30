class jy extends h4 {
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
  get options() {
    return this._def.values;
  }
  get enum() {
    let A = {};
    for (let B of this._def.values) {
      A[B] = B;
    }
    return A;
  }
  get Values() {
    let A = {};
    for (let B of this._def.values) {
      A[B] = B;
    }
    return A;
  }
  get Enum() {
    let A = {};
    for (let B of this._def.values) {
      A[B] = B;
    }
    return A;
  }
  extract(A, B = this._def) {
    return jy.create(A, {
      ...this._def,
      ...B
    });
  }
  exclude(A, B = this._def) {
    return jy.create(this.options.filter(Q => !A.includes(Q)), {
      ...this._def,
      ...B
    });
  }
}