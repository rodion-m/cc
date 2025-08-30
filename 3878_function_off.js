off(A, B) {
    let Q = super.off(A, B);
    if (A === "data") {
      this[sf] = this.listeners("data").length;
      if (this[sf] === 0 && !this[Iz] && !this[dF].length) {
        this[qW] = false;
      }
    }
    return Q;
  }