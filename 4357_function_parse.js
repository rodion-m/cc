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