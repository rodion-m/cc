class Wz extends h4 {
  _parse(A) {
    if (this._getType(A) === U2.undefined) {
      return dX(undefined);
    }
    return this._def.innerType._parse(A);
  }
  unwrap() {
    return this._def.innerType;
  }
}