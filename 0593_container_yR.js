class yR extends h4 {
  _parse(A) {
    if (this._getType(A) === U2.null) {
      return dX(null);
    }
    return this._def.innerType._parse(A);
  }
  unwrap() {
    return this._def.innerType;
  }
}