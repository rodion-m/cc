_parse(A) {
    if (this._getType(A) === U2.undefined) {
      return dX(undefined);
    }
    return this._def.innerType._parse(A);
  }