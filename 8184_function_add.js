add(A) {
    if (!ED(A)) {
      return;
    }
    this._docs.push(A);
    this._myIndex.add(A);
  }