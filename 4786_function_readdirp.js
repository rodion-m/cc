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