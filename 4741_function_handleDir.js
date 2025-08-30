async _handleDir(A, B, Q, Z, G, Y, I) {
    let W = this.fsw._getWatchedDir(QZ.dirname(A));
    let J = W.has(QZ.basename(A));
    if ((!Q || !this.fsw.options.ignoreInitial) && !G && !J) {
      this.fsw._emit(P$.ADD_DIR, A, B);
    }
    W.add(QZ.basename(A));
    this.fsw._getWatchedDir(A);
    let X;
    let F;
    let V = this.fsw.options.depth;
    if ((V == null || Z <= V) && !this.fsw._symlinkPaths.has(I)) {
      if (!G) {
        await this._handleRead(A, Q, Y, G, A, Z, X);
        if (this.fsw.closed) {
          return;
        }
      }
      F = this._watchWithNodeFs(A, (K, H) => {
        if (H && H.mtimeMs === 0) {
          return;
        }
        this._handleRead(K, false, Y, G, A, Z, X);
      });
    }
    return F;
  }