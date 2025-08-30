returns(A) {
    return new qi({
      ...this._def,
      returns: A
    });
  }