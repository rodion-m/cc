_parse(A) {
    let {
      ctx: B
    } = this._processInputParams(A);
    return this._def.getter()._parse({
      data: B.data,
      path: B.path,
      parent: B
    });
  }