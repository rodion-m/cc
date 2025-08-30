min(A, B) {
    return this._addCheck({
      kind: "min",
      value: A.getTime(),
      message: BQ.toString(B)
    });
  }