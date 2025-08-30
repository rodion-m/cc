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