get isDuration() {
    return !!this._def.checks.find(A => A.kind === "duration");
  }