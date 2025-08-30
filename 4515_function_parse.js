_parse(A) {
    if (this._getType(A) === U2.null) {
      return dX(null);
    }
    return this._def.innerType._parse(A);
  }