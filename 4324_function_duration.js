duration(A) {
    return this._addCheck({
      kind: "duration",
      ...BQ.errToObj(A)
    });
  }