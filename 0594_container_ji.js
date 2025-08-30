class ji extends h4 {
  _parse(A) {
    let {
      ctx: B
    } = this._processInputParams(A);
    let Q = B.data;
    if (B.parsedType === U2.undefined) {
      Q = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data: Q,
      path: B.path,
      parent: B
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}