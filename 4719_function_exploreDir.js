async _exploreDir(A, B) {
    let Q;
    try {
      Q = await CY9(A, this._rdOptions);
    } catch (Z) {
      this._onError(Z);
    }
    return {
      files: Q,
      depth: B,
      path: A
    };
  }