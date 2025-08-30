_watchWithNodeFs(A, B) {
    let Q = this.fsw.options;
    let Z = QZ.dirname(A);
    let G = QZ.basename(A);
    this.fsw._getWatchedDir(Z).add(G);
    let I = QZ.resolve(A);
    let W = {
      persistent: Q.persistent
    };
    if (!B) {
      B = uz1;
    }
    let J;
    if (Q.usePolling) {
      let X = Q.interval !== Q.binaryInterval;
      W.interval = X && uY9(G) ? Q.binaryInterval : Q.interval;
      J = cY9(A, I, W, {
        listener: B,
        rawEmitter: this.fsw._emitRaw
      });
    } else {
      J = dY9(A, I, W, {
        listener: B,
        errHandler: this._boundHandleError,
        rawEmitter: this.fsw._emitRaw
      });
    }
    return J;
  }