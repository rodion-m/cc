get isEmail() {
    return !!this._def.checks.find(A => A.kind === "email");
  }