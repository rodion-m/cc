_getInvalidInput(A) {
    let B = this._getOrReturnCtx(A);
    h2(B, {
      code: aA.invalid_type,
      expected: U2.bigint,
      received: B.parsedType
    });
    return tQ;
  }