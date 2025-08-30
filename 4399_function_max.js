max(A, B) {
    return this._addCheck({
      kind: "max",
      value: A.getTime(),
      message: BQ.toString(B)
    });
  }