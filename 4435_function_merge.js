merge(A) {
    return new mZ({
      unknownKeys: A._def.unknownKeys,
      catchall: A._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...A._def.shape()
      }),
      typeName: eA.ZodObject
    });
  }