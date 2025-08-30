max(A, B) {
    return this._addCheck({
      kind: "max",
      value: A,
      ...BQ.errToObj(B)
    });
  }