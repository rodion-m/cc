time(A) {
    if (typeof A === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: A
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof A?.precision === "undefined" ? null : A?.precision,
      ...BQ.errToObj(A?.message)
    });
  }