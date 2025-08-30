class Sy extends h4 {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(A) {
    if (this._def.coerce) {
      try {
        A.data = BigInt(A.data);
      } catch {
        return this._getInvalidInput(A);
      }
    }
    if (this._getType(A) !== U2.bigint) {
      return this._getInvalidInput(A);
    }
    let Q = undefined;
    let Z = new TJ();
    for (let G of this._def.checks) {
      if (G.kind === "min") {
        if (G.inclusive ? A.data < G.value : A.data <= G.value) {
          Q = this._getOrReturnCtx(A, Q);
          h2(Q, {
            code: aA.too_small,
            type: "bigint",
            minimum: G.value,
            inclusive: G.inclusive,
            message: G.message
          });
          Z.dirty();
        }
      } else if (G.kind === "max") {
        if (G.inclusive ? A.data > G.value : A.data >= G.value) {
          Q = this._getOrReturnCtx(A, Q);
          h2(Q, {
            code: aA.too_big,
            type: "bigint",
            maximum: G.value,
            inclusive: G.inclusive,
            message: G.message
          });
          Z.dirty();
        }
      } else if (G.kind === "multipleOf") {
        if (A.data % G.value !== BigInt(0)) {
          Q = this._getOrReturnCtx(A, Q);
          h2(Q, {
            code: aA.not_multiple_of,
            multipleOf: G.value,
            message: G.message
          });
          Z.dirty();
        }
      } else {
        J6.assertNever(G);
      }
    }
    return {
      status: Z.value,
      value: A.data
    };
  }
  _getInvalidInput(A) {
    let B = this._getOrReturnCtx(A);
    h2(B, {
      code: aA.invalid_type,
      expected: U2.bigint,
      received: B.parsedType
    });
    return tQ;
  }
  gte(A, B) {
    return this.setLimit("min", A, true, BQ.toString(B));
  }
  gt(A, B) {
    return this.setLimit("min", A, false, BQ.toString(B));
  }
  lte(A, B) {
    return this.setLimit("max", A, true, BQ.toString(B));
  }
  lt(A, B) {
    return this.setLimit("max", A, false, BQ.toString(B));
  }
  setLimit(A, B, Q, Z) {
    return new Sy({
      ...this._def,
      checks: [...this._def.checks, {
        kind: A,
        value: B,
        inclusive: Q,
        message: BQ.toString(Z)
      }]
    });
  }
  _addCheck(A) {
    return new Sy({
      ...this._def,
      checks: [...this._def.checks, A]
    });
  }
  positive(A) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: BQ.toString(A)
    });
  }
  negative(A) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: BQ.toString(A)
    });
  }
  nonpositive(A) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: BQ.toString(A)
    });
  }
  nonnegative(A) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: BQ.toString(A)
    });
  }
  multipleOf(A, B) {
    return this._addCheck({
      kind: "multipleOf",
      value: A,
      message: BQ.toString(B)
    });
  }
  get minValue() {
    let A = null;
    for (let B of this._def.checks) {
      if (B.kind === "min") {
        if (A === null || B.value > A) {
          A = B.value;
        }
      }
    }
    return A;
  }
  get maxValue() {
    let A = null;
    for (let B of this._def.checks) {
      if (B.kind === "max") {
        if (A === null || B.value < A) {
          A = B.value;
        }
      }
    }
    return A;
  }
}