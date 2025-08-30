length(A, B) {
    return this._addCheck({
      kind: "length",
      value: A,
      ...BQ.errToObj(B)
    });
  }