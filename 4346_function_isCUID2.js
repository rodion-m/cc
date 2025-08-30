get isCUID2() {
    return !!this._def.checks.find(A => A.kind === "cuid2");
  }