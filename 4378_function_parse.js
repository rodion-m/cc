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