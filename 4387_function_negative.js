negative(A) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: BQ.toString(A)
    });
  }