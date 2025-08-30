_getCached() {
    if (this._cached !== null) {
      return this._cached;
    }
    let A = this._def.shape();
    let B = J6.objectKeys(A);
    this._cached = {
      shape: A,
      keys: B
    };
    return this._cached;
  }