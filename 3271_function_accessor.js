static accessor(A) {
    let Q = (this[Ex0] = this[Ex0] = {
      accessors: {}
    }).accessors;
    let Z = this.prototype;
    function G(Y) {
      let I = W21(Y);
      if (!Q[I]) {
        mBQ(Z, Y);
        Q[I] = true;
      }
    }
    if (P0.isArray(A)) {
      A.forEach(G);
    } else {
      G(A);
    }
    return this;
  }