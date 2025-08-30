get isULID() {
    return !!this._def.checks.find(A => A.kind === "ulid");
  }