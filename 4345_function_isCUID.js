get isCUID() {
    return !!this._def.checks.find(A => A.kind === "cuid");
  }