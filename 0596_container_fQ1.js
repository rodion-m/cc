class fQ1 extends h4 {
  _parse(A) {
    if (this._getType(A) !== U2.nan) {
      let Q = this._getOrReturnCtx(A);
      h2(Q, {
        code: aA.invalid_type,
        expected: U2.nan,
        received: Q.parsedType
      });
      return tQ;
    }
    return {
      status: "valid",
      value: A.data
    };
  }
}