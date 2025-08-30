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