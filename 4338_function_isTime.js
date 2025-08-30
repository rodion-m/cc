get isTime() {
    return !!this._def.checks.find(A => A.kind === "time");
  }