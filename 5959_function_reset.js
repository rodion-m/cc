reset(A, B) {
    if (t1._ts_lookahead_iterator_reset(this[0], A[0], B)) {
      this.language = A;
      return true;
    }
    return false;
  }