includes(A, B) {
    return this._addCheck({
      kind: "includes",
      value: A,
      position: B?.position,
      ...BQ.errToObj(B?.message)
    });
  }