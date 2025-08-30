unsubscribe(A) {
    if (!this._listeners) {
      return;
    }
    let B = this._listeners.indexOf(A);
    if (B !== -1) {
      this._listeners.splice(B, 1);
    }
  }