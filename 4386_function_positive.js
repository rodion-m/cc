positive(A) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: BQ.toString(A)
    });
  }