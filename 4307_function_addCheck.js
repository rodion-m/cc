_addCheck(A) {
    return new E$({
      ...this._def,
      checks: [...this._def.checks, A]
    });
  }