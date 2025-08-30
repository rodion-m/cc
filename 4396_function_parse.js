_parse(A) {
    if (this._def.coerce) {
      A.data = new Date(A.data);
    }
    if (this._getType(A) !== U2.date) {
      let G = this._getOrReturnCtx(A);
      h2(G, {
        code: aA.invalid_type,
        expected: U2.date,
        received: G.parsedType
      });
      return tQ;
    }
    if (Number.isNaN(A.data.getTime())) {
      let G = this._getOrReturnCtx(A);
      h2(G, {
        code: aA.invalid_date
      });
      return tQ;
    }
    let Q = new TJ();
    let Z = undefined;
    for (let G of this._def.checks) {
      if (G.kind === "min") {
        if (A.data.getTime() < G.value) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            code: aA.too_small,
            message: G.message,
            inclusive: true,
            exact: false,
            minimum: G.value,
            type: "date"
          });
          Q.dirty();
        }
      } else if (G.kind === "max") {
        if (A.data.getTime() > G.value) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            code: aA.too_big,
            message: G.message,
            inclusive: true,
            exact: false,
            maximum: G.value,
            type: "date"
          });
          Q.dirty();
        }
      } else {
        J6.assertNever(G);
      }
    }
    return {
      status: Q.value,
      value: new Date(A.data.getTime())
    };
  }