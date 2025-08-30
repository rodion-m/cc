_addCheck(A) {
    return new Py({
      ...this._def,
      checks: [...this._def.checks, A]
    });
  }