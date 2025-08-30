_setupTimeout(A, B, Q, Z, G = false) {
    this._timeoutInfo.set(A, {
      timeoutId: setTimeout(Z, B),
      startTime: Date.now(),
      timeout: B,
      maxTotalTimeout: Q,
      resetTimeoutOnProgress: G,
      onTimeout: Z
    });
  }