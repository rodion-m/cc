extend(A) {
    return new mZ({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...A
      })
    });
  }