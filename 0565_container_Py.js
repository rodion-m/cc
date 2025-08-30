class Py extends h4 {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(A) {
    if (this._def.coerce) {
      A.data = Number(A.data);
    }
    if (this._getType(A) !== U2.number) {
      let G = this._getOrReturnCtx(A);
      h2(G, {
        code: aA.invalid_type,
        expected: U2.number,
        received: G.parsedType
      });
      return tQ;
    }
    let Q = undefined;
    let Z = new TJ();
    for (let G of this._def.checks) {
      if (G.kind === "int") {
        if (!J6.isInteger(A.data)) {
          Q = this._getOrReturnCtx(A, Q);
          h2(Q, {
            code: aA.invalid_type,
            expected: "integer",
            received: "float",
            message: G.message
          });
          Z.dirty();
        }
      } else if (G.kind === "min") {
        if (G.inclusive ? A.data < G.value : A.data <= G.value) {
          Q = this._getOrReturnCtx(A, Q);
          h2(Q, {
            code: aA.too_small,
            minimum: G.value,
            type: "number",
            inclusive: G.inclusive,
            exact: false,
            message: G.message
          });
          Z.dirty();
        }
      } else if (G.kind === "max") {
        if (G.inclusive ? A.data > G.value : A.data >= G.value) {
          Q = this._getOrReturnCtx(A, Q);
          h2(Q, {
            code: aA.too_big,
            maximum: G.value,
            type: "number",
            inclusive: G.inclusive,
            exact: false,
            message: G.message
          });
          Z.dirty();
        }
      } else if (G.kind === "multipleOf") {
        if (sZ9(A.data, G.value) !== 0) {
          Q = this._getOrReturnCtx(A, Q);
          h2(Q, {
            code: aA.not_multiple_of,
            multipleOf: G.value,
            message: G.message
          });
          Z.dirty();
        }
      } else if (G.kind === "finite") {
        if (!Number.isFinite(A.data)) {
          Q = this._getOrReturnCtx(A, Q);
          h2(Q, {
            code: aA.not_finite,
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
    return new Py({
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
    return new Py({
      ...this._def,
      checks: [...this._def.checks, A]
    });
  }
  int(A) {
    return this._addCheck({
      kind: "int",
      message: BQ.toString(A)
    });
  }
  positive(A) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: BQ.toString(A)
    });
  }
  negative(A) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: BQ.toString(A)
    });
  }
  nonpositive(A) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: BQ.toString(A)
    });
  }
  nonnegative(A) {
    return this._addCheck({
      kind: "min",
      value: 0,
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
  finite(A) {
    return this._addCheck({
      kind: "finite",
      message: BQ.toString(A)
    });
  }
  safe(A) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: BQ.toString(A)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: BQ.toString(A)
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
  get isInt() {
    return !!this._def.checks.find(A => A.kind === "int" || A.kind === "multipleOf" && J6.isInteger(A.value));
  }
  get isFinite() {
    let A = null;
    let B = null;
    for (let Q of this._def.checks) {
      if (Q.kind === "finite" || Q.kind === "int" || Q.kind === "multipleOf") {
        return true;
      } else if (Q.kind === "min") {
        if (B === null || Q.value > B) {
          B = Q.value;
        }
      } else if (Q.kind === "max") {
        if (A === null || Q.value < A) {
          A = Q.value;
        }
      }
    }
    return Number.isFinite(B) && Number.isFinite(A);
  }
}