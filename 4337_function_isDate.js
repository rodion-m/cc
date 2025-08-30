get isDate() {
    return !!this._def.checks.find(A => A.kind === "date");
  }