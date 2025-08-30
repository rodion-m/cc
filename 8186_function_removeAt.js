removeAt(A) {
    this._docs.splice(A, 1);
    this._myIndex.removeAt(A);
  }