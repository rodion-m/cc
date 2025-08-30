class Ti extends h4 {
  get schema() {
    return this._def.getter();
  }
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
}