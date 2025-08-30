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