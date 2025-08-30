email(A) {
    return this._addCheck({
      kind: "email",
      ...BQ.errToObj(A)
    });
  }