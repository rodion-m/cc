async _addToNodeFs(A, B, Q, Z, G) {
    let Y = this.fsw._emitReady;
    if (this.fsw._isIgnored(A) || this.fsw.closed) {
      Y();
      return false;
    }
    let I = this.fsw._getWatchHelpers(A);
    if (Q) {
      I.filterPath = W => Q.filterPath(W);
      I.filterDir = W => Q.filterDir(W);
    }
    try {
      let W = await fY9[I.statMethod](I.watchPath);
      if (this.fsw.closed) {
        return;
      }
      if (this.fsw._isIgnored(I.watchPath, W)) {
        Y();
        return false;
      }
      let J = this.fsw.options.followSymlinks;
      let X;
      if (W.isDirectory()) {
        let F = QZ.resolve(A);
        let V = J ? await Xo1(A) : A;
        if (this.fsw.closed) {
          return;
        }
        X = await this._handleDir(I.watchPath, W, B, Z, G, I, V);
        if (this.fsw.closed) {
          return;
        }
        if (F !== V && V !== undefined) {
          this.fsw._symlinkPaths.set(F, V);
        }
      } else if (W.isSymbolicLink()) {
        let F = J ? await Xo1(A) : A;
        if (this.fsw.closed) {
          return;
        }
        let V = QZ.dirname(I.watchPath);
        this.fsw._getWatchedDir(V).add(I.watchPath);
        this.fsw._emit(P$.ADD, I.watchPath, W);
        X = await this._handleDir(V, W, B, Z, A, I, F);
        if (this.fsw.closed) {
          return;
        }
        if (F !== undefined) {
          this.fsw._symlinkPaths.set(QZ.resolve(A), F);
        }
      } else {
        X = this._handleFile(I.watchPath, W, B);
      }
      Y();
      if (X) {
        this.fsw._addPathCloser(A, X);
      }
      return false;
    } catch (W) {
      if (this.fsw._handleError(W)) {
        Y();
        return A;
      }
    }
  }