nonnegative(A) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: BQ.toString(A)
    });
  }