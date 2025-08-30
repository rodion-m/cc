class Mi extends h4 {
  _parse(A) {
    if (this._getType(A) !== U2.null) {
      let Q = this._getOrReturnCtx(A);
      h2(Q, {
        code: aA.invalid_type,
        expected: U2.null,
        received: Q.parsedType
      });
      return tQ;
    }
    return dX(A.data);
  }
}