class Pi extends h4 {
  _parse(A) {
    if (A.data !== this._def.value) {
      let B = this._getOrReturnCtx(A);
      h2(B, {
        received: B.data,
        code: aA.invalid_literal,
        expected: this._def.value
      });
      return tQ;
    }
    return {
      status: "valid",
      value: A.data
    };
  }
  get value() {
    return this._def.value;
  }
}