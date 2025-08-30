extract(A, B = this._def) {
    return jy.create(A, {
      ...this._def,
      ...B
    });
  }