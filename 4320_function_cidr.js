cidr(A) {
    return this._addCheck({
      kind: "cidr",
      ...BQ.errToObj(A)
    });
  }