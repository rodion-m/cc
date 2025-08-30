ip(A) {
    return this._addCheck({
      kind: "ip",
      ...BQ.errToObj(A)
    });
  }