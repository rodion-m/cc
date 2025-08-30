constructor(A, B) {
    this.path = A;
    this._removeWatcher = B;
    this.items = new Set();
  }