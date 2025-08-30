uuid(A) {
    return this._addCheck({
      kind: "uuid",
      ...BQ.errToObj(A)
    });
  }