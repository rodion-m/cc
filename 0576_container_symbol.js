class $$ extends h4 {
  _parse(A) {
    let {
      ctx: B,
      status: Q
    } = this._processInputParams(A);
    let Z = this._def;
    if (B.parsedType !== U2.array) {
      h2(B, {
        code: aA.invalid_type,
        expected: U2.array,
        received: B.parsedType
      });
      return tQ;
    }
    if (Z.exactLength !== null) {
      let Y = B.data.length > Z.exactLength.value;
      let I = B.data.length < Z.exactLength.value;
      if (Y || I) {
        h2(B, {
          code: Y ? aA.too_big : aA.too_small,
          minimum: I ? Z.exactLength.value : undefined,
          maximum: Y ? Z.exactLength.value : undefined,
          type: "array",
          inclusive: true,
          exact: true,
          message: Z.exactLength.message
        });
        Q.dirty();
      }
    }
    if (Z.minLength !== null) {
      if (B.data.length < Z.minLength.value) {
        h2(B, {
          code: aA.too_small,
          minimum: Z.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: Z.minLength.message
        });
        Q.dirty();
      }
    }
    if (Z.maxLength !== null) {
      if (B.data.length > Z.maxLength.value) {
        h2(B, {
          code: aA.too_big,
          maximum: Z.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: Z.maxLength.message
        });
        Q.dirty();
      }
    }
    if (B.common.async) {
      return Promise.all([...B.data].map((Y, I) => {
        return Z.type._parseAsync(new w$(B, Y, B.path, I));
      })).then(Y => {
        return TJ.mergeArray(Q, Y);
      });
    }
    let G = [...B.data].map((Y, I) => {
      return Z.type._parseSync(new w$(B, Y, B.path, I));
    });
    return TJ.mergeArray(Q, G);
  }
  get element() {
    return this._def.type;
  }
  min(A, B) {
    return new $$({
      ...this._def,
      minLength: {
        value: A,
        message: BQ.toString(B)
      }
    });
  }
  max(A, B) {
    return new $$({
      ...this._def,
      maxLength: {
        value: A,
        message: BQ.toString(B)
      }
    });
  }
  length(A, B) {
    return new $$({
      ...this._def,
      exactLength: {
        value: A,
        message: BQ.toString(B)
      }
    });
  }
  nonempty(A) {
    return this.min(1, A);
  }
}