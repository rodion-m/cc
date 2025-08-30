ulid(A) {
    return this._addCheck({
      kind: "ulid",
      ...BQ.errToObj(A)
    });
  }