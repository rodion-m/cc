min(A, B) {
    return this._addCheck({
      kind: "min",
      value: A,
      ...BQ.errToObj(B)
    });
  }