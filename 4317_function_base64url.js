base64url(A) {
    return this._addCheck({
      kind: "base64url",
      ...BQ.errToObj(A)
    });
  }