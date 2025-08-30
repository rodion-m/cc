get isUUID() {
    return !!this._def.checks.find(A => A.kind === "uuid");
  }