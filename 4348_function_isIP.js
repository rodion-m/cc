get isIP() {
    return !!this._def.checks.find(A => A.kind === "ip");
  }