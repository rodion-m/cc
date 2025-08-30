matchCheckTest(A, B) {
    if (A && (this.maxDepth === Infinity || A.depth() <= this.maxDepth) && (!B || A.canReaddir()) && (!this.opts.nodir || !A.isDirectory()) && (!this.opts.nodir || !this.opts.follow || !A.isSymbolicLink() || !A.realpathCached()?.isDirectory()) && !this.#Z(A)) {
      return A;
    } else {
      return undefined;
    }
  }