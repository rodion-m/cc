base64(A) {
    return this._addCheck({
      kind: "base64",
      ...BQ.errToObj(A)
    });
  }