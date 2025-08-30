memo(A, B = {}) {
    let Q = this.#J;
    if (!Q) {
      throw new Error("no memoMethod provided to constructor");
    }
    let {
      context: Z,
      forceRefresh: G,
      ...Y
    } = B;
    let I = this.get(A, Y);
    if (!G && I !== undefined) {
      return I;
    }
    let W = Q(A, I, {
      options: Y,
      context: Z
    });
    this.set(A, W, Y);
    return W;
  }