_handleFile(A, B, Q) {
    if (this.fsw.closed) {
      return;
    }
    let Z = QZ.dirname(A);
    let G = QZ.basename(A);
    let Y = this.fsw._getWatchedDir(Z);
    let I = B;
    if (Y.has(G)) {
      return;
    }
    let W = async (X, F) => {
      if (!this.fsw._throttle(bY9, A, 5)) {
        return;
      }
      if (!F || F.mtimeMs === 0) {
        try {
          let V = await cFA(A);
          if (this.fsw.closed) {
            return;
          }
          let {
            atimeMs: K,
            mtimeMs: H
          } = V;
          if (!K || K <= H || H !== I.mtimeMs) {
            this.fsw._emit(P$.CHANGE, A, V);
          }
          if ((_Y9 || xY9 || vY9) && I.ino !== V.ino) {
            this.fsw._closeFile(X);
            I = V;
            let z = this._watchWithNodeFs(A, W);
            if (z) {
              this.fsw._addPathCloser(X, z);
            }
          } else {
            I = V;
          }
        } catch (V) {
          this.fsw._remove(Z, G);
        }
      } else if (Y.has(G)) {
        let {
          atimeMs: V,
          mtimeMs: K
        } = F;
        if (!V || V <= K || K !== I.mtimeMs) {
          this.fsw._emit(P$.CHANGE, A, F);
        }
        I = F;
      }
    };
    let J = this._watchWithNodeFs(A, W);
    if ((!Q || !this.fsw.options.ignoreInitial) && this.fsw._isntIgnored(A)) {
      if (!this.fsw._throttle(P$.ADD, A, 0)) {
        return;
      }
      this.fsw._emit(P$.ADD, A, B);
    }
    return J;
  }