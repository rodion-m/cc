matchCheckSync(A, B) {
    if (B && this.opts.nodir) {
      return;
    }
    let Q;
    if (this.opts.realpath) {
      Q = A.realpathCached() || A.realpathSync();
      if (!Q) {
        return;
      }
      A = Q;
    }
    let G = A.isUnknown() || this.opts.stat ? A.lstatSync() : A;
    if (this.opts.follow && this.opts.nodir && G?.isSymbolicLink()) {
      let Y = G.realpathSync();
      if (Y && (Y?.isUnknown() || this.opts.stat)) {
        Y.lstatSync();
      }
    }
    return this.matchCheckTest(G, B);
  }