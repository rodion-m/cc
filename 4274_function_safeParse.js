safeParse(A, B) {
    let Q = {
      common: {
        issues: [],
        async: B?.async ?? false,
        contextualErrorMap: B?.errorMap
      },
      path: B?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: A,
      parsedType: DN(A)
    };
    let Z = this._parseSync({
      data: A,
      path: Q.path,
      parent: Q
    });
    return FXA(Q, Z);
  }