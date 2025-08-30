cuid(A) {
    return this._addCheck({
      kind: "cuid",
      ...BQ.errToObj(A)
    });
  }