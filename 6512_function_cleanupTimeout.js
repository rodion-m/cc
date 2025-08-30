_cleanupTimeout(A) {
    let B = this._timeoutInfo.get(A);
    if (B) {
      clearTimeout(B.timeoutId);
      this._timeoutInfo.delete(A);
    }
  }