get isBase64url() {
    return !!this._def.checks.find(A => A.kind === "base64url");
  }