class vQ1 extends h4 {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(A) {
    let {
      status: B,
      ctx: Q
    } = this._processInputParams(A);
    if (Q.parsedType !== U2.object) {
      h2(Q, {
        code: aA.invalid_type,
        expected: U2.object,
        received: Q.parsedType
      });
      return tQ;
    }
    let Z = [];
    let G = this._def.keyType;
    let Y = this._def.valueType;
    for (let I in Q.data) {
      Z.push({
        key: G._parse(new w$(Q, I, Q.path, I)),
        value: Y._parse(new w$(Q, Q.data[I], Q.path, I)),
        alwaysSet: I in Q.data
      });
    }
    if (Q.common.async) {
      return TJ.mergeObjectAsync(B, Z);
    } else {
      return TJ.mergeObjectSync(B, Z);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(A, B, Q) {
    if (B instanceof h4) {
      return new vQ1({
        keyType: A,
        valueType: B,
        typeName: eA.ZodRecord,
        ...X4(Q)
      });
    }
    return new vQ1({
      keyType: E$.create(),
      valueType: A,
      typeName: eA.ZodRecord,
      ...X4(B)
    });
  }
}