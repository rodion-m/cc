nonpositive(A) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: BQ.toString(A)
    });
  }