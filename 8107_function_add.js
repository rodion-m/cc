add(A) {
    let B = this.size();
    if (UO(A)) {
      this._addString(A, B);
    } else {
      this._addObject(A, B);
    }
  }