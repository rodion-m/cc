class Ni extends h4 {
  _parse(A) {
    if (this._def.coerce) {
      A.data = Boolean(A.data);
    }
    if (this._getType(A) !== U2.boolean) {
      let Q = this._getOrReturnCtx(A);
      h2(Q, {
        code: aA.invalid_type,
        expected: U2.boolean,
        received: Q.parsedType
      });
      return tQ;
    }
    return dX(A.data);
  }
}