class Gh extends h4 {
  unwrap() {
    return this._def.type;
  }
  _parse(A) {
    let {
      ctx: B
    } = this._processInputParams(A);
    if (B.parsedType !== U2.promise && B.common.async === false) {
      h2(B, {
        code: aA.invalid_type,
        expected: U2.promise,
        received: B.parsedType
      });
      return tQ;
    }
    let Q = B.parsedType === U2.promise ? B.data : Promise.resolve(B.data);
    return dX(Q.then(Z => {
      return this._def.type.parseAsync(Z, {
        path: B.path,
        errorMap: B.common.contextualErrorMap
      });
    }));
  }
}