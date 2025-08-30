class zo1 {
  constructor(A) {
    this.fsw = A;
    this._boundHandleError = B => A._handleError(B);
  }
  _watchWithNodeFs(A, B) {
    let Q = this.fsw.options;
    let Z = QZ.dirname(A);
    let G = QZ.basename(A);
    this.fsw._getWatchedDir(Z).add(G);
    let I = QZ.resolve(A);
    let W = {
      persistent: Q.persistent
    };
    if (!B) {
      B = uz1;
    }
    let J;
    if (Q.usePolling) {
      let X = Q.interval !== Q.binaryInterval;
      W.interval = X && uY9(G) ? Q.binaryInterval : Q.interval;
      J = cY9(A, I, W, {
        listener: B,
        rawEmitter: this.fsw._emitRaw
      });
    } else {
      J = dY9(A, I, W, {
        listener: B,
        errHandler: this._boundHandleError,
        rawEmitter: this.fsw._emitRaw
      });
    }
    return J;
  }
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
  _handleRead(A, B, Q, Z, G, Y, I) {
    A = QZ.join(A, "");
    I = this.fsw._throttle("readdir", A, 1000);
    if (!I) {
      return;
    }
    let W = this.fsw._getWatchedDir(Q.path);
    let J = new Set();
    let X = this.fsw._readdirp(A, {
      fileFilter: F => Q.filterPath(F),
      directoryFilter: F => Q.filterDir(F)
    });
    if (!X) {
      return;
    }
    X.on(kY9, async F => {
      if (this.fsw.closed) {
        X = undefined;
        return;
      }
      let V = F.path;
      let K = QZ.join(A, V);
      J.add(V);
      if (F.stats.isSymbolicLink() && (await this._handleSymlink(F, A, K, V))) {
        return;
      }
      if (this.fsw.closed) {
        X = undefined;
        return;
      }
      if (V === Z || !Z && !W.has(V)) {
        this.fsw._incrReadyCount();
        K = QZ.join(G, QZ.relative(G, K));
        this._addToNodeFs(K, B, Q, Y + 1);
      }
    }).on(P$.ERROR, this._boundHandleError);
    return new Promise((F, V) => {
      if (!X) {
        return V();
      }
      X.once(Ko1, () => {
        if (this.fsw.closed) {
          X = undefined;
          return;
        }
        let K = I ? I.clear() : false;
        F(undefined);
        W.getChildren().filter(H => {
          return H !== A && !J.has(H);
        }).forEach(H => {
          this.fsw._remove(A, H);
        });
        X = undefined;
        if (K) {
          this._handleRead(A, false, Q, Z, G, Y, I);
        }
      });
    });
  }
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
}