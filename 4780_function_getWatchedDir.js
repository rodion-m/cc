_getWatchedDir(A) {
    let B = X6.resolve(A);
    if (!this._watched.has(B)) {
      this._watched.set(B, new AVA(B, this._boundRemove));
    }
    return this._watched.get(B);
  }