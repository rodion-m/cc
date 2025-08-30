regex(A, B) {
    return this._addCheck({
      kind: "regex",
      regex: A,
      ...BQ.errToObj(B)
    });
  }