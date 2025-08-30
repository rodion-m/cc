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