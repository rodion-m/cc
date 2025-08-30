_closePath(A) {
    this._closeFile(A);
    let B = X6.dirname(A);
    this._getWatchedDir(B).remove(X6.basename(A));
  }