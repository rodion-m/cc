finite(A) {
    return this._addCheck({
      kind: "finite",
      message: BQ.toString(A)
    });
  }