startsWith(A, B) {
    return this._addCheck({
      kind: "startsWith",
      value: A,
      ...BQ.errToObj(B)
    });
  }