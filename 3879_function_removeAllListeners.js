removeAllListeners(A) {
    let B = super.removeAllListeners(A);
    if (A === "data" || A === undefined) {
      this[sf] = 0;
      if (!this[Iz] && !this[dF].length) {
        this[qW] = false;
      }
    }
    return B;
  }