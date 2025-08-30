setKeys(A = []) {
    this.keys = A;
    this._keysMap = {};
    A.forEach((B, Q) => {
      this._keysMap[B.id] = Q;
    });
  }