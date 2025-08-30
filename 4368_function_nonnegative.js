nonnegative(A) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: BQ.toString(A)
    });
  }