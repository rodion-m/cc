get isDatetime() {
    return !!this._def.checks.find(A => A.kind === "datetime");
  }