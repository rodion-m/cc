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