_closeFile(A) {
    let B = this._closers.get(A);
    if (!B) {
      return;
    }
    B.forEach(Q => Q());
    this._closers.delete(A);
  }