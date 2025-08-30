endsWith(A, B) {
    return this._addCheck({
      kind: "endsWith",
      value: A,
      ...BQ.errToObj(B)
    });
  }