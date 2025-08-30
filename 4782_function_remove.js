_remove(A, B, Q) {
    let Z = X6.join(A, B);
    let G = X6.resolve(Z);
    Q = Q ?? (this._watched.has(Z) || this._watched.has(G));
    if (!this._throttle("remove", Z, 100)) {
      return;
    }
    if (!Q && this._watched.size === 1) {
      this.add(A, B, true);
    }
    this._getWatchedDir(Z).getChildren().forEach(V => this._remove(Z, V));
    let W = this._getWatchedDir(A);
    let J = W.has(B);
    W.remove(B);
    if (this._symlinkPaths.has(G)) {
      this._symlinkPaths.delete(G);
    }
    let X = Z;
    if (this.options.cwd) {
      X = X6.relative(this.options.cwd, Z);
    }
    if (this.options.awaitWriteFinish && this._pendingWrites.has(X)) {
      if (this._pendingWrites.get(X).cancelWait() === j3.ADD) {
        return;
      }
    }
    this._watched.delete(Z);
    this._watched.delete(G);
    let F = Q ? j3.UNLINK_DIR : j3.UNLINK;
    if (J && !this._isIgnored(Z)) {
      this._emit(F, Z);
    }
    this._closePath(Z);
  }