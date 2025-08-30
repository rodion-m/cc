get isCIDR() {
    return !!this._def.checks.find(A => A.kind === "cidr");
  }