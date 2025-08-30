walkCBSync(A, B, Q) {
    if (this.signal?.aborted) {
      Q();
    }
    this.walkCB2Sync(A, B, new OQ1(this.opts), Q);
  }