_resetTimeout(A) {
    let B = this._timeoutInfo.get(A);
    if (!B) {
      return false;
    }
    let Q = Date.now() - B.startTime;
    if (B.maxTotalTimeout && Q >= B.maxTotalTimeout) {
      this._timeoutInfo.delete(A);
      throw new qV(wV.RequestTimeout, "Maximum total timeout exceeded", {
        maxTotalTimeout: B.maxTotalTimeout,
        totalElapsed: Q
      });
    }
    clearTimeout(B.timeoutId);
    B.timeoutId = setTimeout(B.onTimeout, B.timeout);
    return true;
  }