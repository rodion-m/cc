url(A) {
    return this._addCheck({
      kind: "url",
      ...BQ.errToObj(A)
    });
  }