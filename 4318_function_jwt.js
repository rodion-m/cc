jwt(A) {
    return this._addCheck({
      kind: "jwt",
      ...BQ.errToObj(A)
    });
  }