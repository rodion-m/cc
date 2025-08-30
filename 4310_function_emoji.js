emoji(A) {
    return this._addCheck({
      kind: "emoji",
      ...BQ.errToObj(A)
    });
  }