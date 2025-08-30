_addCheck(A) {
    return new Bh({
      ...this._def,
      checks: [...this._def.checks, A]
    });
  }