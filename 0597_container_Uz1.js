class Uz1 extends h4 {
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
  unwrap() {
    return this._def.type;
  }
}