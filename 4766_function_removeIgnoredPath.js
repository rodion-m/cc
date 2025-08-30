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