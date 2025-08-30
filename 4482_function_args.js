args(...A) {
    return new qi({
      ...this._def,
      args: UN.create(A).rest(Ty.create())
    });
  }