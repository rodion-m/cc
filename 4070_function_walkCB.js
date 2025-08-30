walkCB(A, B, Q) {
    if (this.signal?.aborted) {
      Q();
    }
    this.walkCB2(A, B, new OQ1(this.opts), Q);
  }