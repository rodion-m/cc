multipleOf(A, B) {
    return this._addCheck({
      kind: "multipleOf",
      value: A,
      message: BQ.toString(B)
    });
  }