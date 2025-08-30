class Uo1 extends nY9 {
  constructor(A = {}) {
    super();
    this.closed = false;
    this._closers = new Map();
    this._ignoredPaths = new Set();
    this._throttled = new Map();
    this._streams = new Set();
    this._symlinkPaths = new Map();
    this._watched = new Map();
    this._pendingWrites = new Map();
    this._pendingUnlinks = new Map();
    this._readyCount = 0;
    this._readyEmitted = false;
    let B = A.awaitWriteFinish;
    let Q = {
      stabilityThreshold: 2000,
      pollInterval: 100
    };
    let Z = {
      persistent: true,
      ignoreInitial: false,
      ignorePermissionErrors: false,
      interval: 100,
      binaryInterval: 300,
      followSymlinks: true,
      usePolling: false,
      atomic: true,
      ...A,
      ignored: A.ignored ? dz1(A.ignored) : dz1([]),
      awaitWriteFinish: B === true ? Q : typeof B === "object" ? {
        ...Q,
        ...B
      } : false
    };
    if (pFA) {
      Z.usePolling = true;
    }
    if (Z.atomic === undefined) {
      Z.atomic = !Z.usePolling;
    }
    let G = process.env.CHOKIDAR_USEPOLLING;
    if (G !== undefined) {
      let W = G.toLowerCase();
      if (W === "false" || W === "0") {
        Z.usePolling = false;
      } else if (W === "true" || W === "1") {
        Z.usePolling = true;
      } else {
        Z.usePolling = !!W;
      }
    }
    let Y = process.env.CHOKIDAR_INTERVAL;
    if (Y) {
      Z.interval = Number.parseInt(Y, 10);
    }
    let I = 0;
    this._emitReady = () => {
      I++;
      if (I >= this._readyCount) {
        this._emitReady = uz1;
        this._readyEmitted = true;
        process.nextTick(() => this.emit(j3.READY));
      }
    };
    this._emitRaw = (...W) => this.emit(j3.RAW, ...W);
    this._boundRemove = this._remove.bind(this);
    this.options = Z;
    this._nodeFsHandler = new zo1(this);
    Object.freeze(Z);
  }
  _addIgnoredPath(A) {
    if (Co1(A)) {
      for (let B of this._ignoredPaths) {
        if (Co1(B) && B.path === A.path && B.recursive === A.recursive) {
          return;
        }
      }
    }
    this._ignoredPaths.add(A);
  }
  _removeIgnoredPath(A) {
    this._ignoredPaths.delete(A);
    if (typeof A === "string") {
      for (let B of this._ignoredPaths) {
        if (Co1(B) && B.path === A) {
          this._ignoredPaths.delete(B);
        }
      }
    }
  }
  add(A, B, Q) {
    let {
      cwd: Z
    } = this.options;
    this.closed = false;
    this._closePromise = undefined;
    let G = sFA(A);
    if (Z) {
      G = G.map(Y => {
        return ZI9(Y, Z);
      });
    }
    G.forEach(Y => {
      this._removeIgnoredPath(Y);
    });
    this._userIgnored = undefined;
    if (!this._readyCount) {
      this._readyCount = 0;
    }
    this._readyCount += G.length;
    Promise.all(G.map(async Y => {
      let I = await this._nodeFsHandler._addToNodeFs(Y, !Q, undefined, 0, B);
      if (I) {
        this._emitReady();
      }
      return I;
    })).then(Y => {
      if (this.closed) {
        return;
      }
      Y.forEach(I => {
        if (I) {
          this.add(X6.dirname(I), X6.basename(B || I));
        }
      });
    });
    return this;
  }
  unwatch(A) {
    if (this.closed) {
      return this;
    }
    let B = sFA(A);
    let {
      cwd: Q
    } = this.options;
    B.forEach(Z => {
      if (!X6.isAbsolute(Z) && !this._closers.has(Z)) {
        if (Q) {
          Z = X6.join(Q, Z);
        }
        Z = X6.resolve(Z);
      }
      this._closePath(Z);
      this._addIgnoredPath(Z);
      if (this._watched.has(Z)) {
        this._addIgnoredPath({
          path: Z,
          recursive: true
        });
      }
      this._userIgnored = undefined;
    });
    return this;
  }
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
  getWatched() {
    let A = {};
    this._watched.forEach((B, Q) => {
      let G = (this.options.cwd ? X6.relative(this.options.cwd, Q) : Q) || tFA;
      A[G] = B.getChildren().sort();
    });
    return A;
  }
  emitWithAll(A, B) {
    this.emit(A, ...B);
    if (A !== j3.ERROR) {
      this.emit(j3.ALL, A, ...B);
    }
  }
  async _emit(A, B, Q) {
    if (this.closed) {
      return;
    }
    let Z = this.options;
    if (Ho1) {
      B = X6.normalize(B);
    }
    if (Z.cwd) {
      B = X6.relative(Z.cwd, B);
    }
    let G = [B];
    if (Q != null) {
      G.push(Q);
    }
    let Y = Z.awaitWriteFinish;
    let I;
    if (Y && (I = this._pendingWrites.get(B))) {
      I.lastChange = new Date();
      return this;
    }
    if (Z.atomic) {
      if (A === j3.UNLINK) {
        this._pendingUnlinks.set(B, [A, ...G]);
        setTimeout(() => {
          this._pendingUnlinks.forEach((W, J) => {
            this.emit(...W);
            this.emit(j3.ALL, ...W);
            this._pendingUnlinks.delete(J);
          });
        }, typeof Z.atomic === "number" ? Z.atomic : 100);
        return this;
      }
      if (A === j3.ADD && this._pendingUnlinks.has(B)) {
        A = j3.CHANGE;
        this._pendingUnlinks.delete(B);
      }
    }
    if (Y && (A === j3.ADD || A === j3.CHANGE) && this._readyEmitted) {
      let W = (J, X) => {
        if (J) {
          A = j3.ERROR;
          G[0] = J;
          this.emitWithAll(A, G);
        } else if (X) {
          if (G.length > 1) {
            G[1] = X;
          } else {
            G.push(X);
          }
          this.emitWithAll(A, G);
        }
      };
      this._awaitWriteFinish(B, Y.stabilityThreshold, A, W);
      return this;
    }
    if (A === j3.CHANGE) {
      if (!this._throttle(j3.CHANGE, B, 50)) {
        return this;
      }
    }
    if (Z.alwaysStat && Q === undefined && (A === j3.ADD || A === j3.ADD_DIR || A === j3.CHANGE)) {
      let W = Z.cwd ? X6.join(Z.cwd, B) : B;
      let J;
      try {
        J = await pY9(W);
      } catch (X) {}
      if (!J || this.closed) {
        return;
      }
      G.push(J);
    }
    this.emitWithAll(A, G);
    return this;
  }
  _handleError(A) {
    let B = A && A.code;
    if (A && B !== "ENOENT" && B !== "ENOTDIR" && (!this.options.ignorePermissionErrors || B !== "EPERM" && B !== "EACCES")) {
      this.emit(j3.ERROR, A);
    }
    return A || this.closed;
  }
  _throttle(A, B, Q) {
    if (!this._throttled.has(A)) {
      this._throttled.set(A, new Map());
    }
    let Z = this._throttled.get(A);
    if (!Z) {
      throw new Error("invalid throttle");
    }
    let G = Z.get(B);
    if (G) {
      G.count++;
      return false;
    }
    let Y;
    let I = () => {
      let J = Z.get(B);
      let X = J ? J.count : 0;
      Z.delete(B);
      clearTimeout(Y);
      if (J) {
        clearTimeout(J.timeoutObject);
      }
      return X;
    };
    Y = setTimeout(I, Q);
    let W = {
      timeoutObject: Y,
      clear: I,
      count: 0
    };
    Z.set(B, W);
    return W;
  }
  _incrReadyCount() {
    return this._readyCount++;
  }
  _awaitWriteFinish(A, B, Q, Z) {
    let G = this.options.awaitWriteFinish;
    if (typeof G !== "object") {
      return;
    }
    let Y = G.pollInterval;
    let I;
    let W = A;
    if (this.options.cwd && !X6.isAbsolute(A)) {
      W = X6.join(this.options.cwd, A);
    }
    let J = new Date();
    let X = this._pendingWrites;
    function F(V) {
      lY9(W, (K, H) => {
        if (K || !X.has(A)) {
          if (K && K.code !== "ENOENT") {
            Z(K);
          }
          return;
        }
        let z = Number(new Date());
        if (V && H.size !== V.size) {
          X.get(A).lastChange = z;
        }
        let D = X.get(A);
        if (z - D.lastChange >= B) {
          X.delete(A);
          Z(undefined, H);
        } else {
          I = setTimeout(F, Y, H);
        }
      });
    }
    if (!X.has(A)) {
      X.set(A, {
        lastChange: J,
        cancelWait: () => {
          X.delete(A);
          clearTimeout(I);
          return Q;
        }
      });
      I = setTimeout(F, Y);
    }
  }
  _isIgnored(A, B) {
    if (this.options.atomic && tY9.test(A)) {
      return true;
    }
    if (!this._userIgnored) {
      let {
        cwd: Q
      } = this.options;
      let G = (this.options.ignored || []).map(oFA(Q));
      let I = [...[...this._ignoredPaths].map(oFA(Q)), ...G];
      this._userIgnored = QI9(I, undefined);
    }
    return this._userIgnored(A, B);
  }
  _isntIgnored(A, B) {
    return !this._isIgnored(A, B);
  }
  _getWatchHelpers(A) {
    return new BVA(A, this.options.followSymlinks, this);
  }
  _getWatchedDir(A) {
    let B = X6.resolve(A);
    if (!this._watched.has(B)) {
      this._watched.set(B, new AVA(B, this._boundRemove));
    }
    return this._watched.get(B);
  }
  _hasReadPermissions(A) {
    if (this.options.ignorePermissionErrors) {
      return true;
    }
    return Boolean(Number(A.mode) & 256);
  }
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
  _closePath(A) {
    this._closeFile(A);
    let B = X6.dirname(A);
    this._getWatchedDir(B).remove(X6.basename(A));
  }
  _closeFile(A) {
    let B = this._closers.get(A);
    if (!B) {
      return;
    }
    B.forEach(Q => Q());
    this._closers.delete(A);
  }
  _addPathCloser(A, B) {
    if (!B) {
      return;
    }
    let Q = this._closers.get(A);
    if (!Q) {
      Q = [];
      this._closers.set(A, Q);
    }
    Q.push(B);
  }
  _readdirp(A, B) {
    if (this.closed) {
      return;
    }
    let Q = {
      type: j3.ALL,
      alwaysStat: true,
      lstat: true,
      ...B,
      depth: 0
    };
    let Z = uFA(A, Q);
    this._streams.add(Z);
    Z.once(lFA, () => {
      Z = undefined;
    });
    Z.once(Ko1, () => {
      if (Z) {
        this._streams.delete(Z);
        Z = undefined;
      }
    });
    return Z;
  }
}