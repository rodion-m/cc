subscribe(A) {
    if (this.reason) {
      A(this.reason);
      return;
    }
    if (this._listeners) {
      this._listeners.push(A);
    } else {
      this._listeners = [A];
    }
  }