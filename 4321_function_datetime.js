datetime(A) {
    if (typeof A === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: A
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof A?.precision === "undefined" ? null : A?.precision,
      offset: A?.offset ?? false,
      local: A?.local ?? false,
      ...BQ.errToObj(A?.message)
    });
  }