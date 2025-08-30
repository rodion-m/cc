async matchCheck(A, B) {
    if (B && this.opts.nodir) {
      return;
    }
    let Q;
    if (this.opts.realpath) {
      Q = A.realpathCached() || (await A.realpath());
      if (!Q) {
        return;
      }
      A = Q;
    }
    let G = A.isUnknown() || this.opts.stat ? await A.lstat() : A;
    if (this.opts.follow && this.opts.nodir && G?.isSymbolicLink()) {
      let Y = await G.realpath();
      if (Y && (Y.isUnknown() || this.opts.stat)) {
        await Y.lstat();
      }
    }
    return this.matchCheckTest(G, B);
  }