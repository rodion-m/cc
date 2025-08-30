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