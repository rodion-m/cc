get isInt() {
    return !!this._def.checks.find(A => A.kind === "int" || A.kind === "multipleOf" && J6.isInteger(A.value));
  }