nanoid(A) {
    return this._addCheck({
      kind: "nanoid",
      ...BQ.errToObj(A)
    });
  }