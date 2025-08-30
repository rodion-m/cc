_parse(A) {
    let {
      ctx: B
    } = this._processInputParams(A);
    let Q = B.data;
    return this._def.type._parse({
      data: Q,
      path: B.path,
      parent: B
    });
  }