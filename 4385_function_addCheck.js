_addCheck(A) {
    return new Sy({
      ...this._def,
      checks: [...this._def.checks, A]
    });
  }