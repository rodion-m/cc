close() {
    if (this._closePromise) {
      return this._closePromise;
    }
    this.closed = true;
    this.removeAllListeners();
    let A = [];
    this._closers.forEach(B => B.forEach(Q => {
      let Z = Q();
      if (Z instanceof Promise) {
        A.push(Z);
      }
    }));
    this._streams.forEach(B => B.destroy());
    this._userIgnored = undefined;
    this._readyCount = 0;
    this._readyEmitted = false;
    this._watched.forEach(B => B.dispose());
    this._closers.clear();
    this._watched.clear();
    this._streams.clear();
    this._symlinkPaths.clear();
    this._throttled.clear();
    this._closePromise = A.length ? Promise.all(A).then(() => {
      return;
    }) : Promise.resolve();
    return this._closePromise;
  }