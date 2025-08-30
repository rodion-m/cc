_parse(A) {
    if (this._getType(A) !== U2.symbol) {
      let Q = this._getOrReturnCtx(A);
      h2(Q, {
        code: aA.invalid_type,
        expected: U2.symbol,
        received: Q.parsedType
      });
      return tQ;
    }
    return dX(A.data);
  }