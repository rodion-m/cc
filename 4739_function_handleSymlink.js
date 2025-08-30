async _handleSymlink(A, B, Q, Z) {
    if (this.fsw.closed) {
      return;
    }
    let G = A.fullPath;
    let Y = this.fsw._getWatchedDir(B);
    if (!this.fsw.options.followSymlinks) {
      this.fsw._incrReadyCount();
      let I;
      try {
        I = await Xo1(Q);
      } catch (W) {
        this.fsw._emitReady();
        return true;
      }
      if (this.fsw.closed) {
        return;
      }
      if (Y.has(Z)) {
        if (this.fsw._symlinkPaths.get(G) !== I) {
          this.fsw._symlinkPaths.set(G, I);
          this.fsw._emit(P$.CHANGE, Q, A.stats);
        }
      } else {
        Y.add(Z);
        this.fsw._symlinkPaths.set(G, I);
        this.fsw._emit(P$.ADD, Q, A.stats);
      }
      this.fsw._emitReady();
      return true;
    }
    if (this.fsw._symlinkPaths.has(G)) {
      return true;
    }
    this.fsw._symlinkPaths.set(G, true);
  }