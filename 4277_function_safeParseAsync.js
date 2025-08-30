async safeParseAsync(A, B) {
    let Q = {
      common: {
        issues: [],
        contextualErrorMap: B?.errorMap,
        async: true
      },
      path: B?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: A,
      parsedType: DN(A)
    };
    let Z = this._parse({
      data: A,
      path: Q.path,
      parent: Q
    });
    let G = await ($i(Z) ? Z : Promise.resolve(Z));
    return FXA(Q, G);
  }