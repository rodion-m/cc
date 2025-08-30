trim() {
    return new E$({
      ...this._def,
      checks: [...this._def.checks, {
        kind: "trim"
      }]
    });
  }