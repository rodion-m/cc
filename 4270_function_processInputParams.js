_processInputParams(A) {
    return {
      status: new TJ(),
      ctx: {
        common: A.parent.common,
        data: A.data,
        parsedType: DN(A.data),
        schemaErrorMap: this._def.errorMap,
        path: A.path,
        parent: A.parent
      }
    };
  }