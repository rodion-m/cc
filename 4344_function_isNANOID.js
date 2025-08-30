get isNANOID() {
    return !!this._def.checks.find(A => A.kind === "nanoid");
  }