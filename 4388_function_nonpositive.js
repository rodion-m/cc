nonpositive(A) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: BQ.toString(A)
    });
  }