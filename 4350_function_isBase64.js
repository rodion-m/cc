get isBase64() {
    return !!this._def.checks.find(A => A.kind === "base64");
  }