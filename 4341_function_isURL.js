get isURL() {
    return !!this._def.checks.find(A => A.kind === "url");
  }