cuid2(A) {
    return this._addCheck({
      kind: "cuid2",
      ...BQ.errToObj(A)
    });
  }