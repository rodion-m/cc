_addPathCloser(A, B) {
    if (!B) {
      return;
    }
    let Q = this._closers.get(A);
    if (!Q) {
      Q = [];
      this._closers.set(A, Q);
    }
    Q.push(B);
  }